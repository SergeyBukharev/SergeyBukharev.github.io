// Run with node --test tools/test-rknsim2.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as classic from '../rknsim/engine.js';
import * as winter from '../rknsim2/engine.js';

test('winter keeps the original start, boost timing, unlocks and previous upgrade effects', () => {
  assert.deepEqual(winter.awardKeys.slice(0, classic.awardKeys.length), classic.awardKeys);
  assert.deepEqual(winter.boosts, classic.boosts);
  assert.deepEqual(winter.upgrades.squads, classic.upgrades.squads);
  for (const [key, original] of Object.entries(classic.upgrades)) {
    const item = winter.upgrades[key];
    assert.equal(winter.milestone(key), classic.milestone(key));
    assert.deepEqual(item.price.filter(p => p < winter.MEGA_UNLOCK),
      original.price.filter(p => p < classic.MEGA_UNLOCK));
    assert.deepEqual(item.effect.slice(0, original.effect.length), original.effect);
    assert.equal(item.effect.length, item.price.length + 1);
    assert.ok(item.price.every((p, i) => Number.isSafeInteger(p) && p > (item.price[i - 1] ?? 0)));
  }
});

test('every planet has a fifth level, with the bonus and radio progress restored after saving', () => {
  for (const planet of winter.planets) {
    const game = new winter.Game({total: 2e12, balance: 2e12});
    for (let i = 0; i < 5; i++) {
      const before = game.rate;
      assert.ok(game.buy(planet), planet);
      assert.ok(game.rate > before);
    }
    assert.equal(game.buy(planet), false);
    assert.ok(game.buy('squads'));
    game.tick(99_999);
    const restored = new winter.Game(JSON.parse(JSON.stringify(game)));
    assert.deepEqual(restored, game);
    assert.equal(restored.tick(1), restored.baseRate / 1000 + 1);
    assert.equal(restored.ban(true), restored.power + 10);
  }
});

// Compare the actual engines with the same deterministic strategy. Buy the cheapest
// available upgrade at most twice a second, without a voluntary protocol reset.
function play({Game, upgrades, MEGA_UNLOCK}, {clicks, shift, boosts}) {
  const game = new Game();
  const keys = Object.keys(upgrades);
  let nextBuy = 0, nextHit = 0, megaAt;
  for (let ms = 0; ms < 3_600_000; ms += 50) {
    game.tick(50);
    if (boosts) {
      game.startBoost('dns');
      game.startBoost('runet');
    }
    if (ms >= nextHit) {
      game.ban(shift);
      nextHit += 1000 / clicks;
    }
    if (game.total >= MEGA_UNLOCK) megaAt ??= ms;
    if (ms < nextBuy) continue;
    const [key] = keys.filter(k => game.canBuy(k)).sort((a, b) => game.price(a) - game.price(b));
    if (!key) continue;
    assert.ok(game.buy(key));
    nextBuy = ms + 500;
    if (game.protocol) {
      assert.ok(game.awards.includes('banmaster'));
      assert.equal(game.permanent, 2);
      if (Game === winter.Game) assert.equal(game.lunar, true);
      assert.equal(game.total, 0);
      assert.equal(game.balance, 0);
      assert.ok(Object.values(game.levels).every(n => !n));
      return {megaAt, finish: ms + 50};
    }
  }
  assert.fail('BANMASTER was not reached within one simulated hour');
}

for (const strategy of [
  {clicks: 3, boosts: true},
  {clicks: 4, boosts: true, shift: true},
  {clicks: 2, boosts: false},
  {clicks: 4, boosts: false}
]) {
  test('unchanged mega unlock and a longer run ' + JSON.stringify(strategy), t => {
    const first = play(classic, strategy);
    const second = play(winter, strategy);
    const ratio = second.finish / first.finish;
    t.diagnostic(`${first.finish / 1000}s → ${second.finish / 1000}s (+${Math.round((ratio - 1) * 100)}%)`);
    assert.equal(second.megaAt, first.megaAt);
    assert.ok(ratio >= 1.30 && ratio <= 1.45);
  });
}
