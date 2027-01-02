// Desktop: slow or stalled individual WebP responses must not hold up the UI.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const root = path.resolve(__dirname, '..');
const origin = 'https://buharev.site';
async function run(engine, reducedMotion, downlink = 10) {
  const browser = await engine.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 920 }, reducedMotion, serviceWorkers: 'block' });
  const blocked = [], errors = [];
  let resume;
  const gate = new Promise(r => resume = r);
  try {
    page.setDefaultTimeout(14000);
    await page.addInitScript(speed => {
      Object.defineProperty(navigator, 'connection', {
        value: { downlink: speed, effectiveType: '4g', saveData: false }
      });
    }, downlink);
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
      if (url.origin !== origin || !file.startsWith(root + path.sep)) return route.abort();
      if (/\/avatars\/(?!01\.)\d+\.webp$/.test(url.pathname)) {
        blocked.push(path.basename(file));
        await gate;
      }
      if (/\/(snowcap|flakes|frost)\.svg$/.test(url.pathname)) return route.abort();
      return route.fulfill({ path: file });
    });
    await page.goto(origin + '/', { waitUntil: 'domcontentloaded' });
    const avatar = page.locator('#avatar');
    const snapshot = () => page.evaluate(() => {
      const layer = document.querySelector('.winter');
      const css = getComputedStyle(layer, '::before');
      const tile = document.querySelector('#avatar canvas');
      return {
        preview: !!tile && tile.getContext('2d').getImageData(0, 0, tile.width, tile.height).data.some(Boolean),
        width: tile?.width,
        winter: document.body.classList.contains('snowing') && layer.offsetWidth > 0,
        visibility: +getComputedStyle(layer).opacity,
        flakes: css.content !== 'none' && css.backgroundImage.startsWith('url("data:'),
        opacity: +css.opacity,
        animating: css.animationName.includes('flurry'),
        icon: document.querySelector('[data-avatar-favicon]').href.split('/').pop(),
        caps: document.querySelectorAll('.snow-drift').length
      };
    });
    await avatar.click();
    await page.waitForTimeout(160);
    const first = await snapshot();
    console.log(engine.name(), reducedMotion, downlink, 'Stalled Santa', first);
    assert(first.preview && first.winter, 'Santa was drawn without starting winter');
    assert(first.width >= 136, 'The initial preview is smaller than the visible avatar');
    assert(first.flakes && first.opacity >= .2, 'No immediately visible snow');
    assert.equal(first.animating, reducedMotion !== 'reduce');
    assert.equal(first.icon, '76.png');
    await page.waitForSelector('.featured .snow-drift');
    await page.keyboard.press('Control+ArrowRight');
    await page.waitForTimeout(240);
    const second = await snapshot();
    assert(second.preview);
    if (reducedMotion === 'reduce') assert(!second.winter && !second.caps);
    else {
      assert(second.winter && second.caps && second.visibility > 0 && second.visibility < 1,
        'The snow and frost should still be fading while the next portrait loads');
      await page.evaluate(() => { window.initialDrift = document.querySelector('.snow-drift'); });
    }
    assert.equal(second.icon, '02.png');
    await page.keyboard.press('Control+ArrowLeft');
    await page.waitForSelector('body.snowing:not(.thawing) .featured .snow-drift');
    if (reducedMotion !== 'reduce') {
      await page.waitForTimeout(1300);
      const again = await snapshot();
      assert(again.winter && again.visibility === 1 && again.caps === second.caps);
      assert(await page.evaluate(() => window.initialDrift === document.querySelector('.snow-drift') &&
        document.querySelectorAll('.snow-flight').length === 1), 'Rapid re-entry must reuse the existing drifts');
    }
    await page.keyboard.press('Control+ArrowRight');
    await page.waitForTimeout(240);
    if (engine === chromium && reducedMotion === 'no-preference') {
      const start = blocked.length;
      const pos = await avatar.boundingBox();
      for (let i = 0; i < 10; i++) {
        await page.mouse.click(pos.x + 48, pos.y + 112);
        await page.waitForTimeout(170);
      }
      assert(blocked.length - start < 5, 'Medium-paced clicks queued too many stalled full portraits');
      await page.waitForTimeout(320);
      assert.equal((await snapshot()).icon, '12.png');
      assert.equal((await snapshot()).width, 136);
      await page.keyboard.down('Control');
      for (let i = 0; i < 10; i++) await page.keyboard.press('ArrowLeft');
      await page.keyboard.up('Control');
    }
    resume();
    await page.waitForFunction(() => document.querySelectorAll('.avatar img[src*="/02.webp"]').length === 2 &&
      !document.querySelector('.avatar canvas,.snowing,.snow-drift'));
    assert.equal((await snapshot()).icon, '02.png');
    assert.deepEqual(errors, []);
    console.log('Delayed responses, reverse and full resolution OK', blocked);
  } finally {
    resume();
    await browser.close();
  }
}
(async () => {
  await run(chromium, 'no-preference', 1.7);
  await run(chromium, 'no-preference');
  await run(webkit, 'no-preference');
  await run(chromium, 'reduce');
})().catch(error => { console.error(error); process.exitCode = 1; });
