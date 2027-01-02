// node tools/test-loyalty.cjs (Playwright with Chromium and WebKit)
const {chromium, webkit} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

async function test(engine, width, reduced = false) {
  const mobile = width < 600;
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({
      viewport:{width,height:mobile ? 740 : 900}, hasTouch:mobile, isMobile:mobile,
      serviceWorkers:'block', reducedMotion:reduced ? 'reduce' : 'no-preference'
    });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + url.pathname.replace(/\/$/,'/index.html'));
      if (!file.startsWith(root + path.sep) || url.hostname !== 'example.test') return route.abort();
      return route.fulfill({path:file});
    });
    await page.addInitScript(() => {
      const animate = Element.prototype.animate;
      window.waves = 0;
      Element.prototype.animate = function(...args) {
        if (this.matches('.reward-wave')) window.waves++;
        return animate.apply(this,args);
      };
    });
    await page.goto('https://example.test/test/case-1/');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.cart').evaluate(el => el.scrollIntoView({block:'center'}));
    const tap = s => mobile ? page.tap(s) : page.click(s);
    const box = s => page.locator(s).boundingBox();
    const read = async s => (await page.textContent(s)).replace(/\s/g,'');
    const waves = async n => assert.equal(await page.evaluate(() => window.waves), reduced ? 0 : n);
    const add = '#add-plug', plus = '#more-plugs', minus = '#fewer-plugs', count = '#plug-count';
    const initial = await box(add);
    await waves(0);
    if (mobile) await tap(add);
    else await page.press(add, 'Enter');
    assert.ok(await page.isVisible(count),'First addition shows the quantity');
    assert.equal(await read(count),'1');
    assert.equal(await read('#payable'),'4500₽');
    assert.equal(await read('.ring'),'10%');
    await waves(1);
    if (!mobile) assert.equal(await page.evaluate(() => document.activeElement.id),'more-plugs');
    const [left,middle,right] = await Promise.all([box(minus),box(count),box(plus)]);
    assert.ok(left.x < middle.x && right.x > middle.x);
    assert.ok(Math.abs(middle.x + middle.width/2 - initial.x - initial.width/2) < 1);
    assert.ok(Math.abs(initial.y - left.y) < 1,'The button stays in place');
    for (const b of [left,right]) assert.ok(b.width >= 44 && b.height >= 44);
    for (let n=2;n<=4;n++) await tap(plus);
    await waves(1);
    assert.equal(await read('#subtotal'),'7400₽');
    assert.match(await read('#target'),/600₽/);
    await tap(plus);
    await waves(2);
    assert.equal(await read('.ring'),'15%');
    assert.equal(await read('#amount'),'−1230₽');
    assert.equal(await read('#payable'),'6970₽');
    assert.doesNotMatch(await read('#target'),/[−-]/);
    await tap(plus);
    await tap(minus);
    await tap('.modes [data-mode="cashback"]');
    assert.ok(Math.abs(initial.y - (await box(plus)).y) < 1,'Cashback label must not move the stepper');
    await tap('#language');
    assert.equal(await read('#amount'),'+1230₽');
    assert.equal(await read('#payable'),'8200₽');
    assert.equal(await read(count),'5');
    await tap(minus);
    await waves(2);
    assert.equal(await read('.ring'),'10%');
    await tap(plus);
    await waves(3);
    for(let n=5;n>0;n--) await tap(minus);
    assert.ok(await page.isVisible(add));
    assert.ok(!await page.isVisible(count));
    assert.equal(await read('#subtotal'),'4200₽');
    await waves(3);
    await tap(add);
    await waves(4);
    assert.equal(await read('#amount'),'+500₽');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors,[]);
    console.log(engine.name(),width,reduced ? 'reduced' : 'motion','OK');
  } finally {await browser.close();}
}
(async () => {
  await test(chromium,1280);
  await test(chromium,320,true);
  await test(webkit,390);
})().catch(e=>{console.error(e);process.exitCode=1;});
