import test from 'node:test';
import assert from 'node:assert/strict';
import { district, camera } from '../rknsim2/district.js';

test('A ban leaves a trace and a new round restores the neighbourhood', () => {
  const target = 2e12;
  const clean = district(0,target);
  assert.ok(clean.people >= 10);
  assert.deepEqual(clean.damage, [0,0,0]);
  assert.ok(district(1,target).damage.some(v => v > 0));
  let prev = clean;
  for(const n of [10,50,100,500,2500,1e4,5e5,1e7,1e8,1e10,target]){
    const curr = district(n,target);
    assert.ok(curr.people <= prev.people && curr.people >= 0);
    assert.ok(curr.damage.every((v,i) => v >= prev.damage[i] && v <= 1));
    prev=curr;
  }
  assert.ok(district(500000,target).people>0);
  assert.deepEqual(prev.damage,[1,1,1]);
  assert.equal(prev.people,0);
  assert.deepEqual(district(0,target),clean);
});

test('The ban target fits inside the courtyard at phone and desktop sizes', () => {
  for(const [w,h] of [[320,568],[390,844],[430,932],[768,1024],[820,360],[1440,900],[2048,1244],[2560,1080]]) {
    const v = camera(w,h);
    const width = v.button * w/v.w, center = (v.horizon+v.center)*h/v.h;
    assert.ok(width >= 108, String([w,h,width]));
    assert.ok(width < w*.57);
    assert.ok(center - width*.35 > 80);
    assert.ok(center + width*.35 < h - 54);
    assert.ok(v.center - v.button*.35 >= 98);
    assert.ok(v.center + v.button*.35 < 242);
  }
});

test('Short landscape screens keep the combo meter clear of the upgrade bar', () => {
  for (const [w, h, controlsTop] of [[568,320,264],[844,390,313],[740,360,292],[1024,500,430]]) {
    const v = camera(w, h, controlsTop);
    const bottom = (v.horizon + v.center) * h/v.h + v.button*w/v.w*48/136;
    assert.ok(bottom < controlsTop - 14, String([w,h,bottom]));
  }
});
