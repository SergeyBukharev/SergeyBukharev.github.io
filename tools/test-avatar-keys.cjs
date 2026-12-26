// Run with Playwright and Chromium installed, as for build-cv.cjs.
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

async function test() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ serviceWorkers: 'block', colorScheme: 'dark' });
    const root = path.resolve(__dirname, '..');
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
      if (url.origin !== 'https://buharev.site' || !file.startsWith(root + path.sep)) return route.abort();
      return route.fulfill({ path: file });
    });
    await page.goto('https://buharev.site/');
    await page.waitForFunction(() => document.querySelector('#avatar img').naturalWidth > 0);
    await page.evaluate(() => {
      // Count actual work, not elapsed time, so the test also runs on slow machines.
      const stats = window.stats = { decodes: 0, animations: 0, icons: 0, draws: 0 };
      const { decode } = HTMLImageElement.prototype;
      HTMLImageElement.prototype.decode = function () {
        if (this.src.includes('/avatars/')) stats.decodes++;
        return decode.call(this);
      };
      const { animate } = Element.prototype;
      Element.prototype.animate = function (...args) {
        if (this.closest('.avatar')) stats.animations++;
        return animate.apply(this, args);
      };
      const { drawImage } = CanvasRenderingContext2D.prototype;
      CanvasRenderingContext2D.prototype.drawImage = function (...args) {
        if (this.canvas.closest('#avatar')) stats.draws++;
        return drawImage.apply(this, args);
      };
      new MutationObserver(mutations => stats.icons += mutations.length)
        .observe(document.querySelector('[data-avatar-favicon]'), { attributes: true, attributeFilter: ['href'] });
    });
    await page.keyboard.down('Control');
    await page.keyboard.press('ArrowRight');
    await page.waitForSelector('#avatar img[src*="/76.webp"]', {timeout: 3500});
    assert.equal(await page.locator('body.snowing .winter').isVisible(), true);
    assert.match(await page.locator('[data-avatar-favicon]').getAttribute('href'), /76\.png$/);
    // 80 keydowns, changing direction three times, ending on 07.
    for (const [key, count] of [['ArrowRight', 24], ['ArrowLeft', 18], ['ArrowRight', 19], ['ArrowLeft', 19]]) {
      for (let i = 0; i < count; i++) {
        await page.keyboard.down(key);
        await page.waitForTimeout(24);
      }
      await page.keyboard.up(key);
    }
    await page.keyboard.up('Control');
    await page.waitForFunction(() => document.querySelectorAll('.avatar img[src*="/07.webp"]').length === 2 &&
      document.querySelector('[data-avatar-favicon]').href.endsWith('/07.png') && !document.querySelector('.avatar canvas'));
    assert.equal(await page.locator('.winter').isVisible(), false);
    await page.waitForTimeout(500);
    assert.equal(await page.locator('.avatar img').count(), 2);
    const stats = await page.evaluate(() => window.stats);
    console.log(stats);
    assert(stats.decodes < 24, 'Repeated keys must not decode every intermediate full-size image');
    assert(stats.animations < 36 && stats.icons < 10, 'Avoid restarting animations and the tab icon on each repeat');
    assert(stats.draws > 5, 'The visible portrait should still change while a key is held');
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
test().catch(error => { console.error(error); process.exitCode = 1; });
