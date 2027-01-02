// Run with Node and Playwright. Exercise the snow and its host links together.
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const root = path.resolve(__dirname, '..');
const origin = 'https://buharev.site';

async function check(engine, touch, reduced) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({
      viewport: touch ? { width: 375, height: 812 } : { width: 1200, height: 860 },
      hasTouch: touch, isMobile: touch, deviceScaleFactor: touch ? 2 : 1,
      colorScheme: touch ? 'light' : 'dark', reducedMotion: reduced ? 'reduce' : 'no-preference',
      serviceWorkers: 'block'
    });
    const errors = [], snow = [];
    page.setDefaultTimeout(12000);
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
      if (url.origin !== origin || !file.startsWith(root + path.sep)) return route.abort();
      if (url.pathname.endsWith('/snow.js')) snow.push(url.href);
      return route.fulfill({ path: file });
    });
    await page.goto(origin + '/');
    const card = page.locator('.featured .visual').first();
    const cap = card.locator('.snow-drift');
    const toggle = () => touch ? page.locator('#avatar').tap() : page.locator('#avatar').click();
    assert.equal(snow.length, 0);
    await toggle();
    await page.waitForSelector('body.snowing');
    await card.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await cap.waitFor();
    assert.equal(await page.locator('.featured .snow-drift').count(), 4);
    const projects = page.locator('.other .cover');
    assert(await projects.count() > 0);
    // Lazy icons can have a loading skeleton in ::after, but never a cap image.
    assert(await projects.evaluateAll(icons => icons.every(icon =>
      !icon.querySelector('.snow-drift') && !getComputedStyle(icon, '::after').backgroundImage.includes('url(')
    )), 'Project icons must not collect snow, including CSS fallback caps');
    await page.waitForTimeout(750);
    // Measure the thickness of the centre of the drift above the cover.
    const depth = () => card.evaluate(el => {
      const canvas = el.querySelector('canvas'), box = canvas.getBoundingClientRect();
      const k = canvas.height / box.height;
      const row = Math.round((el.getBoundingClientRect().top - box.y) * k);
      const pixels = canvas.getContext('2d').getImageData(canvas.width / 2, 0, 1, row).data;
      let filled = 0;
      // Do not count loose powder flying above the surface.
      for (let i = pixels.length - 1; i > 0 && pixels[i] > 120; i -= 4) filled++;
      return filled / k;
    });
    const before = await depth();
    assert(before > 5, 'Missing snowcap');
    const box = await card.boundingBox();
    const y = box.y - 4;
    if (touch) {
      await cap.evaluate(el => {
        const rect = el.getBoundingClientRect();
        for (let i = 0; i <= 10; i++) {
          el.dispatchEvent(new PointerEvent(i === 0 ? 'pointerdown' : i === 10 ? 'pointerup' : 'pointermove', {
            bubbles: true, isPrimary: true, pointerId: 7, pointerType: 'touch',
            clientX: rect.x + rect.width * (.15 + .07 * i), clientY: rect.bottom - 15
          }));
        }
      });
      await page.touchscreen.tap(box.x + 36, y);
    } else {
      await page.mouse.move(box.x + box.width * .25, y);
      await page.mouse.move(box.x + box.width * .83, y, { steps: 14 });
      await page.mouse.click(box.x + box.width * .83, y);
      // A drag that starts in the snow can finish over the linked picture.
      await page.mouse.move(box.x + 40, y);
      await page.mouse.down();
      await page.mouse.move(box.x + 96, y + 52, { steps: 5 });
      await page.mouse.up();
    }
    await page.waitForTimeout(600);
    assert.equal(page.url(), origin + '/');
    const after = await depth();
    assert(after < before / 2, 'Movement must clear the path');
    await page.setViewportSize({ width: touch ? 320 : 940, height: 780 });
    await page.waitForTimeout(120);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.keyboard.press('Control+ArrowRight');
    if (!reduced) {
      await page.waitForFunction(() => {
        const drift = document.querySelector('.featured .snow-drift');
        if (!drift) return false;
        const layer = getComputedStyle(document.querySelector('.winter'));
        const canvas = drift.querySelector('canvas');
        const ratio = canvas.getBoundingClientRect().height / canvas.offsetHeight;
        const settings = getComputedStyle(document.querySelector('.settings'), '::after');
        return +layer.opacity > 0 && +layer.opacity < .99 &&
          +getComputedStyle(drift).opacity < 1 && getComputedStyle(drift).pointerEvents === 'none' &&
          ratio > 0 && ratio < .95 && +settings.opacity < 1;
      }, null, {timeout: 2200});
    }
    await page.waitForSelector('body:not(.snowing)');
    assert.equal(await page.locator('.snow-drift, .snow-flight, .thawing').count(), 0);
    assert.equal(await page.locator('.winter').isVisible(), false);
    await page.keyboard.press('Control+ArrowLeft');
    await cap.waitFor();
    assert.equal(snow.length, 1);
    // Check that an ordinary tap below the snow still navigates. Loading all
    // the videos in the destination case is outside the scope of this test.
    const opened = page.waitForURL('**/vsesmart-cashback/', { waitUntil: 'commit' });
    if (touch) await card.tap({ position: { x: 87, y: 106 } });
    else await card.click({ position: { x: 87, y: 106 } });
    await opened;
    assert.deepEqual(errors, []);
    console.log(engine.name(), { touch, reduced, before, after });
  } finally { await browser.close(); }
}
(async () => {
  await check(chromium, false, false);
  await check(webkit, true, false);
  await check(chromium, true, true);
})().catch(e => { console.error(e); process.exitCode = 1; });
