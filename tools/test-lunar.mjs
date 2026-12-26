import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, upgrades, planets } from '../rknsim2/engine.js';

const moon = ['automod','timeout','raid','registry'];
const restore = game => new Game(JSON.parse(JSON.stringify(game)));
const maximum = lunar => Object.fromEntries(Object.entries(upgrades)
  .filter(([key]) => lunar || !moon.includes(key))
  .map(([key,item]) => [key, item.price.length]));

test('a voluntary multiplier cannot skip winter, but its final purchase unlocks the Moon', () => {
  const game = new Game({total:1e12, balance:1e12});
  assert.equal(game.remainingLevels,69);
  assert.equal(game.buy('automod'),false);
  assert.ok(game.restart());
  assert.equal(game.lunar,false);
  assert.ok(!game.awards.includes('landing'));
  const levels=maximum(false);
  levels.neptune--;
  const end = new Game({total:3e12,balance:1e12,levels});
  assert.equal(end.remainingLevels,1);
  assert.ok(end.buy('neptune'));
  assert.ok(end.lunar);
  assert.deepEqual([end.total,end.balance,end.permanent,end.pastBans],[0,0,2,3e12]);
  assert.ok(end.awards.includes('banmaster') && end.awards.includes('landing'));
  assert.equal(end.remainingLevels,86);
  assert.equal(end.price('automod'),30);
  assert.equal(end.price('power'),40);
  assert.deepEqual(restore(end),end);
});

test('upgrade an existing BANMASTER save without wiping its round', () => {
  const g=new Game({awards:['banmaster'],protocol:3,total:1000,balance:800,levels:{power:2}});
  assert.ok(g.lunar);
  assert.equal(g.power,40);
  assert.equal(g.balance,800);
  assert.ok(g.buy('automod'));
  assert.equal(g.tick(1000),g.autoRate);
  assert.ok(g.autoRate>0);
  assert.deepEqual(restore(g),g);
  assert.equal(g.ban(true),g.power+10);
});

test('fifth clicks trigger raid bonuses and shorten cooldowns without shortening active boosts', () => {
  const g=new Game({awards:['banmaster'],total:1e8,balance:1e8});
  for(const key of ['raid','timeout','combo','auto'])assert.ok(g.buy(key));
  assert.ok(g.startBoost('dns'));
  for(let i=0;i<5;i++)g.ban();
  assert.equal(g.activeMs('dns'),30000);
  assert.ok(g.awards.includes('intercept'));
  g.tick(30000);
  const before = g.timers.dns;
  for(let i=0;i<4;i++)assert.equal(g.ban(),g.power);
  assert.equal(g.ban(),g.power*g.effect('combo')*g.effect('raid'));
  assert.equal(g.timers.dns,before-1000*g.effect('timeout'));
});

test('the registry scales with bases, lunar goals persist across protocols and the last purchase',()=>{
  const g=new Game({awards:['banmaster'],protocol:1,total:1e14,balance:1e14});
  assert.equal(g.buy('registry'),false);
  let rate=0;
  for(const key of planets) {
    const delta=g.newBaseGain(key), before=g.baseRate;
    assert.ok(g.buy(key));
    assert.equal(g.baseRate-before,delta);
    rate+=g.effect(key);
    if(key==='mars') assert.ok(g.buy('registry'));
    assert.equal(g.baseRate,rate*g.autoMultiplier*(1+g.effect('registry')*(planets.indexOf(key)+1)));
  }
  assert.ok(g.awards.includes('sync'));
  assert.ok(g.restart());
  assert.ok(g.lunar);
  assert.ok(g.awards.includes('sync'));
  const levels=maximum(true);
  levels.registry--;
  const end=new Game({protocol:1,total:1e15,balance:1e15,awards:g.awards,levels});
  assert.equal(end.remainingLevels,1);
  assert.ok(end.awards.includes('nightshift'));
  assert.ok(end.buy('registry'));
  assert.equal(end.balance,0);
  assert.equal(end.permanent,4);
  assert.ok(end.lunar && end.awards.includes('lunarMaster'));
  assert.deepEqual(end,restore(end));
});

test('both cycles can be completed by playing, buying and using boosts', t => {
  const g = new Game();
  const keys = Object.keys(upgrades);
  const finish = [];
  for (let step=0; step<24000 && finish.length<2; step++) {
    g.tick(100);
    g.startBoost('dns');
    g.startBoost('runet');
    if (step%3===0) g.ban();
    if (step%5) continue;
    const [best] = keys.filter(k => g.canBuy(k)).sort((a,b) => g.price(a) - g.price(b));
    if (!best) continue;
    const old = g.protocol;
    assert.ok(g.buy(best));
    if (old!==g.protocol) finish.push(step/10);
  }
  assert.equal(finish.length,2);
  assert.ok(g.awards.includes('lunarMaster'));
  assert.ok(g.awards.includes('intercept'));
  assert.ok(g.awards.includes('sync'));
  const [winter,end] = finish, lunar=end-winter;
  t.diagnostic('Yard '+winter+'s, Moon '+lunar+'s');
  assert.ok(lunar>=winter*.75 && lunar<=winter*1.5);
});
