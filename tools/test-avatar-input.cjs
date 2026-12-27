// Simulate taps with the network deliberately held. Run with Node and Playwright.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const root = path.resolve(__dirname, '..');
const origin = 'https://buharev.site';
async function run(engine) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 },
      serviceWorkers: 'block', hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
    page.setDefaultTimeout(4500);
    const errors = [], files = [];
    let release, outage;
    const gate = new Promise(resolve => release = resolve);
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => Object.defineProperty(navigator, 'connection', {
      value: { saveData: true, effectiveType: '3g', downlink: 1.5 }
    }));
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
      if (url.origin !== origin || !file.startsWith(root + path.sep)) return route.abort();
      if (url.pathname.includes('/avatars/') && file.endsWith('.webp')) {
        files.push(path.basename(file));
        if (outage && !file.endsWith('01.webp') && (outage === 'all' || !file.includes('strip-'))) return route.abort();
        if (!file.endsWith('01.webp')) await gate;
      }
      return route.fulfill({ path: file });
    });
    await page.goto(origin + '/');
    const avatar = page.locator('#avatar');
    const tap = () => page.touchscreen.tap(72, 96);
    const drawn = () => avatar.evaluate(button => {
      const tile = button.querySelector('canvas');
      return tile && tile.getContext('2d').getImageData(0, 0, tile.width, tile.height).data.some(Boolean);
    });
    await tap();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    const instant = await drawn();
    release();
    assert.equal(instant, true, 'First tap must show a preview without waiting for the network');
    await page.waitForSelector('#avatar img[src*="/76.webp"]');
    assert(!files.some(f => /preview|strip/.test(f)), 'Single tap downloaded the browsing atlas');
    await page.waitForTimeout(250);
    const start = files.length;
    for (let i = 0; i < 24; i++) await tap();
    await page.waitForFunction(() => document.querySelectorAll('.avatar img[src*="/25.webp"]').length === 2 &&
      !document.querySelector('.avatar canvas'));
    const portraits = files.slice(start).filter(f => /^\d+\.webp$/.test(f));
    assert(portraits.length <= 4, 'Fast taps loaded intermediate portraits: ' + portraits.length);
    await page.waitForTimeout(220);
    await page.locator('.signature .avatar').tap();
    await page.waitForFunction(() => document.querySelectorAll('.avatar img[src*="/26.webp"]').length === 2);
    await page.waitForTimeout(250);
    assert.equal(await page.locator('.avatar img').count(), 2);
    assert.equal(await page.locator('.is-pressed').count(), 0);
    // A touch hold must stop on the last painted pose, even when the
    // browser follows pointerup with a synthetic click.
    const touch = type => avatar.evaluate((button, name) => {
      const { x, y } = button.getBoundingClientRect();
      button.dispatchEvent(new PointerEvent(name, { bubbles: true, pointerId: 73,
        pointerType: 'touch', isPrimary: true, clientX: x + 42, clientY: y + 60 }));
    }, type);
    await avatar.scrollIntoViewIfNeeded();
    await touch('pointerdown');
    await page.waitForSelector('#avatar canvas');
    await page.waitForTimeout(150);
    await touch('pointercancel');
    assert.equal(await page.locator('.avatar canvas,.is-pressed').count(), 0);
    assert.equal(await page.locator('.avatar img[src*="/26.webp"]').count(), 2);
    await touch('pointerdown');
    await page.waitForSelector('#avatar canvas');
    await page.waitForTimeout(200);
    await touch('pointerup');
    await avatar.evaluate(button => button.click());
    await page.waitForFunction(() => !document.querySelector('.avatar canvas,.is-pressed'));
    const poses = await page.locator('.avatar img').evaluateAll(imgs => imgs.map(i => i.src));
    assert.equal(poses.length, 2);
    assert.equal(poses[0], poses[1]);
    await page.waitForTimeout(250);
    assert.equal(await avatar.locator('img').getAttribute('src').then(src => new URL(src, origin).href), poses[0]);
    // Firefox can dispatch mouse events without matching pointer events
    // when both touch input and a mouse are available.
    await page.waitForTimeout(400);
    await avatar.evaluate(button => {
      const { x, y } = button.getBoundingClientRect();
      for (const type of ['mousedown', 'mouseup', 'click']) {
        button.dispatchEvent(new MouseEvent(type, { bubbles: true, detail: 1, clientX: x + 24, clientY: y + 24 }));
      }
    });
    await page.waitForTimeout(320);
    assert.notEqual(await avatar.locator('img:last-of-type').evaluate(i => i.src), poses[0]);
    // Simulate an outage after the first page load. The fifth step needs a
    // strip. Even without strips the embedded avatars must keep cycling.
    for (outage of ['portraits', 'all']) {
      await page.reload();
      for (let i = 0; i < 5; i++) {
        await tap();
        await page.waitForTimeout(220);
      }
      const icon = page.locator('[data-avatar-favicon]');
      const expected = outage === 'portraits' ? '05.png' : '132.png';
      assert((await icon.getAttribute('href')).endsWith(expected), 'Stuck on step five: ' + outage);
      assert.equal(await page.locator('.avatar img[src^="data:"]').count(), 2);
      await page.keyboard.press('Control+ArrowLeft');
      await page.waitForTimeout(240);
      assert((await icon.getAttribute('href')).endsWith('04.png'));
    }
    assert.deepEqual(errors, []);
    console.log(engine.name(), 'First tap, 24 rapid taps, footer and slow network OK', portraits);
  } finally {
    await browser.close();
  }
}
(async () => { for (const engine of [chromium, webkit]) await run(engine); })()
  .catch(error => { console.error(error); process.exitCode = 1; });
