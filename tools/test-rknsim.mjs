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
