// Run with node --test tools/test-rknsim.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, upgrades } from '../rknsim/engine.js';

test('Shift is additive on every manual press, including combo hits', () => {
  const g = new Game();
  assert.equal(g.ban(), 1);
  assert.equal(g.ban(true), 11);
  assert.equal(g.total, 12);
  assert.equal(g.buy('power'), true);
  assert.equal(g.balance, 2);
  assert.equal(g.total, 12);
  assert.equal(g.ban(true), 12);
  const combo = new Game({total: 400, balance: 400});
  assert.ok(combo.buy('combo'));
  for (let i = 1; i < 5; i++) assert.equal(combo.ban(), 1);
  assert.equal(combo.ban(true), 13);
  assert.equal(combo.ban(), 1);
});

test('a milestone unlocks on the exact lifetime amount and stays open after spending', () => {
  const g = new Game();
  assert.equal(g.buy('power'), false);
  assert.equal(g.unlocked('auto'), false);
  for (let n = 0; n < 49; n++) g.ban();
  assert.equal(g.unlocked('auto'), false);
  g.ban();
  assert.equal(g.unlocked('auto'), true);
  assert.ok(g.buy('auto'));
  assert.equal(g.balance, 0);
  assert.equal(g.total, 50);
  assert.equal(g.unlocked('auto'), true);
  assert.equal(g.buy('auto'), false);
  assert.equal(g.buy('unknown'), false);
});

test('automatic bans accrue by elapsed time, with partial seconds preserved', () => {
  const g = new Game({total: 10000, balance: 10000});
  assert.equal(g.tick(2000), 0);
  assert.ok(g.buy('auto'));
  assert.equal(g.tick(900), 0);
  assert.equal(g.tick(1100), 2);
  assert.ok(g.buy('server'));
  assert.equal(g.tick(1000), 26);
  assert.ok(g.buy('satellite'));
  assert.equal(g.tick(1000), 52);
  assert.equal(g.ban(true), 12);
  assert.equal(g.tick(-1000), 0);
});

test('each tier has a price, meaningful progression, a cap and a restorable state', () => {
  for (const key of Object.keys(upgrades)) {
    const g = new Game({total: 1e13, balance: 1e13});
    let count = 0, last = 0;
    while (g.price(key) !== null) {
      const price = g.price(key);
      assert.ok(price > last);
      last = price;
      assert.ok(g.buy(key));
      assert.ok(++count < 100);
    }
    assert.ok(count > 0);
    assert.equal(g.buy(key), false);
    const restored = new Game(JSON.parse(JSON.stringify(g)));
    assert.deepEqual(restored, g);
  }
});

test('invalid saved data cannot poison fresh progress', () => {
  const g = new Game({total: NaN, balance: -99, levels:{auto: 800, power: -1}, hits: 'x'});
  assert.equal(g.total, 0);
  assert.equal(g.balance, 0);
  assert.equal(g.rate, 0);
  assert.equal(g.ban(), 1);
});

test('all mega upgrades unlock at 500,000 lifetime bans and stay unlocked after spending', () => {
  const g = new Game({total: 499999, balance: 499999});
  const keys = ['turbo', 'network', 'pulse', 'squads'];
  for (const key of keys) assert.equal(g.buy(key), false);
  g.ban();
  for (const key of keys) assert.ok(g.canBuy(key), key);
  assert.ok(g.buy('turbo'));
  assert.ok(g.balance < 500000);
  assert.equal(g.total, 500000);
  assert.ok(keys.every(key => g.unlocked(key)));
  assert.equal(g.ban(true), 12);
  assert.equal(new Game({total: 500000, balance: 0}).buy('network'), false);
});

test('a pulse adds auto income on the fifth hit and stacks with combo without multiplying Shift', () => {
  const g = new Game({total: 2000000, balance: 2000000, levels: {server: 1, satellite: 1}});
  assert.ok(g.buy('network'));
  assert.equal(g.rate, 100);
  assert.ok(g.buy('pulse'));
  for (let i=0; i<4; i++) assert.equal(g.ban(), 2);
  assert.equal(g.ban(true), 2 + 10 + 100);
  assert.ok(g.buy('combo'));
  for (let i=0; i<4; i++) assert.equal(g.ban(), 2);
  const restored = new Game(JSON.parse(JSON.stringify(g)));
  assert.equal(restored.ban(true), 2 * 3 + 10 + 100);
  assert.equal(restored.ban(), 2);
});

test('bases unlock in stages, add production and keep working while away', () => {
  const g = new Game({total: 500000, balance: 500000, levels: {mars: 1, saturn: 1, neptune: 1}});
  assert.equal(g.rate, 0);
  const planets = ['mars', 'saturn', 'neptune'];
  let income = 0;
  for (const key of planets) {
    const threshold = upgrades[key].unlock;
    assert.ok(threshold > g.total);
    g.earn(threshold - g.total - 1);
    assert.equal(g.buy(key), false);
    g.earn(1);
    assert.ok(g.buy(key));
    income += upgrades[key].effect[1];
    assert.equal(g.rate, income);
  }
  const restored = new Game(JSON.parse(JSON.stringify(g)));
  assert.ok(restored.buy('satellite'));
  assert.ok(restored.buy('network'));
  assert.equal(restored.rate, income * 4);
  assert.equal(restored.tick(14400000), income * 4 * 14400);
  assert.ok(restored.buy('mars'));
  assert.ok(restored.rate > income * 4);
});

test('old saves keep the same output and start without any new upgrades', () => {
  const g = new Game({total: 1000000000, balance: 123, levels: {power: 10, auto: 9, satellite: 4, server: 6}});
  assert.equal(g.power, 2500 * 16);
  assert.equal(g.rate, (1800 + 25600) * 16);
  assert.equal(g.balance, 123);
  for (const key of ['turbo', 'network', 'pulse', 'squads', 'mars', 'saturn', 'neptune']) assert.equal(g.levels[key], 0);
});

test('even at full production four hours offline preserve the fractional balance', () => {
  const levels = Object.fromEntries(Object.entries(upgrades).map(([key, item]) => [key, item.price.length]));
  levels.combo = 0; // Leave one manual upgrade unfinished to keep this run active.
  const g = new Game({total: 1e13, levels, remainder: 999});
  assert.ok(g.rate > 4_900_000_000);
  assert.equal(g.tick(14_400_000), g.rate * 14_400);
  assert.equal(g.remainder, 999);
});

test('Employee of the Month is awarded exactly once at 100M, including old and idle games', () => {
  const g = new Game({total: 99_999_999, balance: 0});
  assert.ok(Array.isArray(g.awards));
  assert.ok(!g.awards.includes('employee'));
  g.ban();
  assert.ok(g.awards.includes('employee'));
  g.ban(true);
  assert.equal(g.awards.filter(key => key === 'employee').length, 1);
  assert.ok(new Game({total: 120_000_000}).awards.includes('employee'));
  const idle = new Game({total: 99_999_900, levels: {server: 1}});
  idle.tick(10_000);
  assert.ok(idle.awards.includes('employee'));
  assert.deepEqual(new Game(JSON.parse(JSON.stringify(idle))).awards, idle.awards);
});

test('temporary click and auto boosts can overlap and never extend on reactivation or restore', () => {
  const g = new Game({total: 999, levels: {auto: 1}});
  assert.equal(typeof g.startBoost, 'function');
  assert.ok(!g.startBoost('dns'));
  g.ban();
  assert.ok(g.startBoost('dns'));
  assert.equal(g.ban(true), 15);
  assert.ok(!g.startBoost('runet'));
  g.earn(500_000);
  assert.ok(g.startBoost('runet'));
  assert.ok(g.awards.includes('double'));
  assert.equal(g.tick(29_500), 88);
  assert.ok(!g.startBoost('dns'));
  const restored = new Game(JSON.parse(JSON.stringify(g)));
  assert.equal(restored.power, 5);
  assert.equal(restored.tick(500), 2);
  assert.equal(restored.power, 1);
  assert.equal(restored.rate, 3);
  assert.ok(!restored.startBoost('dns'));
  assert.equal(restored.tick(270_500), 810);
  assert.equal(restored.rate, 1);
  assert.equal(restored.tick(500), 1);
  assert.ok(!restored.startBoost('runet'));
  assert.ok(restored.startBoost('dns'));
  restored.tick(600_000);
  assert.ok(restored.startBoost('runet'));
  assert.ok(!restored.startBoost('unknown'));
});

test('an idle boost multiplies only its five minutes, including planetary production', () => {
  const g = new Game({total: 12_000_000, levels: {mars: 1, auto: 1}});
  assert.equal(typeof g.startBoost, 'function');
  assert.ok(g.startBoost('runet'));
  assert.equal(g.rate, 120003);
  assert.equal(g.tick(14_400_000), 40001 * (14_400 + 600));
  assert.equal(g.rate, 40001);
  assert.ok(g.startBoost('runet'));
  assert.equal(new Game({total: 500000}).startBoost('runet'), false);
});

test('protocol resets only the run, doubles permanent output once per goal and retains awards', () => {
  const g = new Game({total: 99_999_999, balance: 1_000_000, levels: {power: 4, mars: 1, combo: 1}, hits: 4});
  assert.equal(typeof g.restart, 'function');
  assert.equal(g.restart(), false);
  g.earn(1);
  g.startBoost('dns');
  assert.ok(g.restart());
  assert.equal(g.total, 0);
  assert.equal(g.balance, 0);
  assert.equal(g.hits, 0);
  assert.equal(g.rate, 0);
  assert.ok(Object.values(g.levels).every(level => !level));
  assert.ok(g.awards.includes('employee') && g.awards.includes('mars') && g.awards.includes('protocol'));
  assert.equal(g.restart(), false);
  assert.equal(g.ban(true), 12);
  g.earn(100_000_000);
  assert.ok(g.buy('auto') && g.buy('mars'));
  assert.equal(g.rate, 80002);
  assert.equal(g.restart(), false);
  const restored = new Game(JSON.parse(JSON.stringify(g)));
  assert.equal(restored.power, 2);
  assert.equal(restored.rate, g.rate);
  restored.earn(900_000_000);
  assert.ok(restored.restart());
  assert.equal(restored.ban(), 4);
  assert.deepEqual(new Game().awards, []);
});

test('squads award exactly one discrete ban at each radio interval, including after reload', () => {
  assert.ok(upgrades.squads);
  assert.equal(upgrades.squads.group, 'mega');
  let g = new Game({total: 500_000, balance: 500_000, levels: {satellite: 2, network: 1}, protocol: 1});
  for (const seconds of [100, 80, 50, 1]) {
    assert.ok(g.buy('squads'));
    const before = g.balance;
    assert.equal(g.tick(seconds * 1000 - 1), 0);
    g = new Game(JSON.parse(JSON.stringify(g)));
    assert.equal(g.tick(1), 1);
    assert.equal(g.balance, before + 1);
    assert.equal(g.tick(seconds * 1000 * 5), 5);
  }
  assert.equal(g.rate, 1);
  assert.equal(g.buy('squads'), false);
  assert.equal(g.tick(14_400_000), 14_400);
});

test('radio progress carries over proportionally on upgrade and never multiplies with auto-bans', () => {
  const g = new Game({total: 1e6, balance: 1e6, levels: {auto: 1, pulse: 1}});
  assert.ok(g.buy('squads'));
  assert.equal(g.tick(50_000), 50);
  assert.ok(g.buy('squads'));
  assert.ok(g.startBoost('runet'));
  assert.equal(g.tick(39_000), 117);
  assert.equal(g.tick(1000), 4);
  for (let i=0; i<4; i++) assert.equal(g.ban(), 1);
  assert.equal(g.ban(), 4);
  assert.equal(g.tick(14_400_000), 14_400 + 260 * 2 + 180);
});

test('BANMASTER starts a new VPN round only after the last level of every branch, in any order', () => {
  const full = Object.fromEntries(Object.entries(upgrades).map(([key, item]) => [key, item.price.length]));
  for (const last of Object.keys(full)) {
    const levels = {...full, [last]: full[last] - 1};
    const g = new Game({total: 2e12, balance: 1e12, levels, remainder: 900, hits: 3});
    assert.equal(g.awards.includes('banmaster'), false);
    g.startBoost('dns');
    assert.ok(g.buy(last), last);
    assert.ok(g.awards.includes('banmaster'));
    assert.ok(g.awards.includes('solar') && g.awards.includes('employee') && g.awards.includes('protocol'));
    assert.equal(g.protocol, 1);
    assert.equal(g.total, 0);
    assert.equal(g.pastBans, 2e12);
    assert.equal(g.balance, 0);
    assert.equal(g.rate, 0);
    assert.equal(g.power, 2);
    assert.equal(g.hits + g.remainder + g.radioElapsed + g.timers.dns, 0);
    assert.ok(Object.values(g.levels).every(level => level === 0));
    assert.deepEqual(new Game(JSON.parse(JSON.stringify(g))), g);
  }
});

test('manual resets do not grant BANMASTER and old full saves still need the squad', () => {
  const levels = Object.fromEntries(Object.entries(upgrades).map(([key, item]) => [key, item.price.length]));
  delete levels.squads;
  const manual = new Game({total: 2e12, balance: 1e12, levels});
  assert.equal(manual.total, 2e12);
  assert.ok(manual.restart());
  assert.ok(!manual.awards.includes('banmaster'));
  for (const protocol of [5, 6]) {
    const g = new Game({total: 2e12, balance: 1e12, levels, protocol, awards: ['banmaster']});
    for (let i=0; i<4; i++) assert.ok(g.buy('squads'));
    assert.equal(g.total, 0);
    assert.equal(g.permanent, 64);
    assert.equal(g.awards.filter(key => key === 'banmaster').length, 1);
  }
});
