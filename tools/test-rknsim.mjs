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
  const g = new Game({total: 1e13, balance: 1e13});
  for (const key of Object.keys(upgrades)) {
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
  }
  const restored = new Game(JSON.parse(JSON.stringify(g)));
  assert.deepEqual(restored, g);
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
  const keys = ['turbo', 'network', 'pulse'];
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
  for (const key of ['turbo', 'network', 'pulse', 'mars', 'saturn', 'neptune']) assert.equal(g.levels[key], 0);
});

test('even at full production four hours offline preserve the fractional balance', () => {
  const levels = Object.fromEntries(Object.entries(upgrades).map(([key, item]) => [key, item.price.length]));
  const g = new Game({total: 1e13, levels, remainder: 999});
  assert.equal(g.tick(14_400_000), g.rate * 14_400);
  assert.equal(g.remainder, 999);
});
