// Run with node tools/test-rknsim2-shop.cjs and Playwright installed.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

async function test() {
  const browser = await chromium.launch();
  try {
    const root = path.resolve(__dirname, '..');
    const page = await browser.newPage({
      viewport: {width: 1440, height: 900}, locale: 'ru-RU',
      serviceWorkers: 'block', reducedMotion: 'reduce'
    });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    // Keep snowflakes in identical positions when the save is reloaded.
    await page.addInitScript(() => {
      let seed = 7;
      Math.random = () => ((seed = Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32;
    });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
      if (url.origin !== 'https://buharev.site' || !file.startsWith(root + path.sep)) return route.abort();
      return route.fulfill({path: file});
    });
    const load = async game => {
      const init = await page.addInitScript(game => {
        localStorage.setItem('portfolio.language', 'ru');
        localStorage.setItem('rknsim.v2', JSON.stringify({game, sound:false}));
      }, game);
      await page.goto('https://buharev.site/rknsim2/');
      await init.dispose();
      await page.click('#open-shop');
    };
    const row = key => page.locator('[data-upgrade="' + key + '"]');
    const power = row('power');
    const value = id => page.locator('#' + id).evaluate(e => e.textContent.replace(/\s/g, ' '));
    await load({total:100_000_000, balance:100_000});
    assert.equal(await value('score'), '100 K');
    assert.equal(await value('balance'), '100 K');
    assert.equal(await value('run-total'), '100 KK');
    assert.equal(await value('shop-total'), '100 KK');
    await page.click('#tab-mega');
    assert.match(await row('turbo').innerText(), /150\sK/);
    assert.ok(await row('turbo').isDisabled());
    await load({total:96_632_361_134, balance:44_620_733_514});
    assert.equal(await value('score'), '44.62 KKK');
    assert.equal(await value('run-total'), '96,63 KKK');
    assert.equal(await value('run-label'), 'банов за раунд');
    await page.click('#tab-bases');
    await row('neptune').click();
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('rknsim.v2')).game.balance), 29_620_733_514);
    await load({total:96_632_361_134, balance:44_620_733_514, levels:{turbo:3, network:3}});
    await page.click('#tab-mega');
    assert.match(await row('network').innerText(), /Не хватает 15,38\sKKK/);
    await load({total:1_000_000_000_000, balance:999_999, levels:{power:10}});
    assert.equal(await value('score'), '999.99 K');
    assert.equal(await value('shop-total'), '1 KKKK');
    assert.ok(await power.isDisabled());
    assert.equal(await power.locator('.shortfall').innerText(), 'Не хватает 1');

    await load({total:3505, balance:135, levels:{power:4}});
    assert.ok(await power.evaluate(b => b.disabled));
    assert.match(await power.innerText(), /Не хватает 765/);
    assert.match(await power.innerText(), /900/);
    assert.match(await row('satellite').innerText(), /5\s000 банов за раунд/);
    const color = key => row(key).locator('.price').evaluate(e => getComputedStyle(e).backgroundColor);
    assert.notEqual(await color('auto'), await color('power'));
    await row('auto').click();
    assert.ok(await row('auto').isDisabled());

    // Observe the automatic transition at the exact purchase price.
    await page.clock.install();
    await load({total:100, balance:8, levels:{auto:1}});
    await page.clock.fastForward(2100);
    await page.waitForSelector('[data-upgrade="power"]:enabled');
    assert.doesNotMatch(await power.innerText(), /Не хватает/);
    await power.click();
    assert.ok(await power.isDisabled());

    // Inspect the actual pixels above the buildings. Spending and upgrading an
    // existing base must not cause additional damage to the antenna.
    const sky = () => page.locator('#yard').evaluate(canvas => {
      const copy = document.createElement('canvas');
      copy.width = canvas.width;
      copy.height = Math.floor(canvas.height * .345);
      copy.getContext('2d').drawImage(canvas, 0, 0);
      return copy.toDataURL();
    });
    await load({total:1e11, balance:1e11});
    const stages = [await sky()];
    await page.click('#tab-bases');
    for (const planet of ['saturn', 'mars', 'neptune']) {
      await row(planet).click();
      stages.push(await sky());
      if (planet === 'saturn') {
        await row(planet).click();
        assert.ok(await sky() === stages[1], 'levelling up destroyed another section');
      }
    }
    assert.equal(new Set(stages).size, 4, 'intact antenna and three different stages');
    await page.reload();
    assert.ok(await sky() === stages[3], 'lost damage after reload');
    await page.click('#open-boosts');
    await page.click('#restart');
    await page.click('#restart-confirm');
    assert.ok(await sky() === stages[0], 'antenna not restored after restart');
    assert.ok(await page.locator('#tab-lunar').isHidden(), 'early protocol should not unlock the Moon');

    // Buy the last level in the yard and check that both the scene and shop
    // switch in place. No save migration or page reload should be required.
    const {upgrades} = await import('../rknsim2/engine.js');
    const levels = Object.fromEntries(Object.entries(upgrades)
      .filter(([,item]) => item.group !== 'lunar')
      .map(([key,item]) => [key, item.price.length]));
    levels.neptune--;
    await load({total:3e12, balance:1e12, levels});
    await page.click('#tab-bases');
    await row('neptune').click();
    await page.waitForSelector('#victory[open]');
    assert.equal(await value('victory-heading'), 'BANMASTER');
    assert.ok(await page.locator('html.on-moon').count());
    await page.click('#victory .close');
    assert.ok(await sky() !== stages[0]);
    assert.equal(await value('score'),'0');
    await page.press('body','Shift+r');
    assert.equal(await value('score'),'12');
    for(let n=0; n<10; n++) await page.click('#ban');
    await page.click('#open-shop');
    await row('automod').click();
    assert.equal(await value('population'),'Экипаж базы · 7');
    await page.reload();
    await page.waitForSelector('html.on-moon', {state:'attached'});
    await page.click('#open-achievements');
    assert.equal(await page.locator('[data-award="landing"].earned').count(),1);
    await page.click('#achievements .close');
    await page.click('#options');
    await page.click('#reset');
    await page.click('#confirm');
    assert.equal(await page.locator('html.on-moon').count(),0);
    assert.ok(await page.locator('#tab-lunar').isHidden());
    assert.equal(await value('score'),'0');
    assert.deepEqual(errors, []);
    console.log('RKN SIM 2 shop, antenna, Moon landing and full reset OK');
  } finally {
    await browser.close();
  }
}

test().catch(error => { console.error(error); process.exitCode = 1; });
