// Run with Playwright and Chromium. A cached Back must not depend on the origin.
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png'
};
let holdHome = false;
let requests = 0;
const pending = [];
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404).end();
    return;
  }
  const send = () => {
    if (res.destroyed) return;
    if (url.pathname === '/') requests++;
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(fs.readFileSync(file));
  };
  if (holdHome && url.pathname === '/') pending.push(send);
  else send();
});

async function test() {
  const browser = await chromium.launch();
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const home = 'http://127.0.0.1:' + server.address().port + '/';
    const page = await browser.newPage({ viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(home);
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    const beforeReload = requests;
    await page.reload();
    assert(requests > beforeReload, 'Explicit reload should refresh home');

    for (const route of ['mechanisms/', 'cv/', 'tyter/', 'new/research/']) {
      const link = page.locator('a[href="/' + route + '"]:visible').first();
      const before = await link.evaluate(a => {
        a.scrollIntoView({ block: 'center', behavior: 'instant' });
        return scrollY;
      });
      await link.tap();
      await page.waitForURL(home + route);
      const length = await page.evaluate(() => history.length);
      holdHome = true;
      try {
        await page.locator('a.back, a.portfolio-back').first().tap({ noWaitAfter: true });
        // Shorter than the worker's 4s fallback, with no timing budget on layout.
        await page.waitForURL(home, { waitUntil: 'commit', timeout: 3000 });
      } finally {
        holdHome = false;
        pending.splice(0).forEach(send => send());
      }
      await page.waitForSelector('#work-tab');
      await page.evaluate(() => document.fonts.ready);
      const after = await page.evaluate(() => ({ y: scrollY, length: history.length }));
      assert(Math.abs(after.y - before) <= 2, route + ' lost the original scroll position');
      assert.equal(after.length, length, route + ' added a duplicate homepage');
    }
    // A shared link must still lead home, even when there is no prior portfolio entry.
    const direct = await browser.newPage();
    await direct.goto(home + 'mechanisms/');
    await direct.locator('a.portfolio-back').click();
    await direct.waitForURL(home + '#mechanisms');
    await direct.waitForSelector('#mechanisms');
    assert.deepEqual(errors, []);
    console.log('Return navigation OK');
  } finally {
    await browser.close();
    server.close();
  }
}
test().catch(error => { console.error(error); process.exitCode = 1; });
