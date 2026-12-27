// Test the production worker with a local origin and deliberately withheld responses.
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const requests = [];
const pending = [];
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
let blocked;
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const name = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
  if (!name.startsWith(root + path.sep) || !fs.existsSync(name) || !fs.statSync(name).isFile()) {
    res.writeHead(404).end();
    return;
  }
  requests.push(url.pathname);
  const send = () => {
    if (res.destroyed) return;
    res.writeHead(200, { 'Content-Type': types[path.extname(name)], 'Cache-Control': 'public, max-age=600' });
    res.end(fs.readFileSync(name));
  };
  if (url.pathname === blocked) pending.push(send);
  else send();
});
function release() {
  blocked = null;
  pending.splice(0).forEach(send => send());
}

async function test() {
  const browser = await chromium.launch();
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const home = 'http://127.0.0.1:' + server.address().port + '/';
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2 });
    blocked = '/new/site.js';
    try {
      await page.goto(home, { waitUntil: 'commit' });
      await page.locator('h1').waitFor({ state: 'visible', timeout: 2500 });
      assert(!requests.includes('/new/portfolio.css'), 'Home waited for external styles');
    } finally { release(); }
    await page.waitForFunction(() => navigator.serviceWorker.controller);
    // Simulate a previous visit followed by a new deploy and a direct visit
    // (for example after the github.io redirect). A fast server should win.
    const ageHome = (age = 600000) => page.evaluate(async age => {
      const cache = await caches.open((await caches.keys()).find(k => k.startsWith('sb-portfolio-')));
      await cache.put('/', new Response('<h1>Outdated</h1>', { headers: {
        'Content-Type': 'text/html', Date: new Date(Date.now() - age).toUTCString()
      } }));
    }, age);
    await ageHome(1000);
    await page.goto(home);
    assert.notEqual(await page.locator('h1').textContent(), 'Outdated', 'Direct entry kept the previous snow module');
    await ageHome();
    await page.goto(home);
    assert.notEqual(await page.locator('h1').textContent(), 'Outdated', 'Direct visit served outdated HTML');
    const covers = requests.filter(p => /-studio-\d+\.webp$/.test(p));
    assert(covers.some(p => p.includes('basket-studio-768')));
    assert(!covers.some(p => /-studio-86\d/.test(p)), 'Fetched two sizes for a narrow screen');
    assert(!covers.some(p => /-studio-1\d{3}/.test(p)), 'Mobile installation fetched desktop covers');
    const destination = home + 'tyter/';
    await page.goto(destination);
    await page.waitForFunction(async url => !!await caches.match(url), destination);
    // A stalled refresh must not block browsing, or replace the cached page with an error.
    await ageHome();
    blocked = '/';
    try {
      await page.goto(home, { waitUntil: 'domcontentloaded', timeout: 1500 });
      assert.equal(await page.locator('h1').textContent(), 'Outdated');
    } finally { release(); }
    await page.waitForFunction(async () => (await (await caches.match('/')).text()).includes('work-tab'));
    await page.goto(home);
    blocked = '/tyter/';
    try {
      await page.locator('#tyter > a').hover();
      await page.waitForTimeout(220);
      await page.goto(destination, { waitUntil: 'commit', timeout: 2500 });
    } finally { release(); }
    await page.context().setOffline(true);
    await page.goto(home);
    await page.locator('#work-tab').waitFor();
    await page.locator('.featured img').evaluateAll(images => Promise.all(images.map(i => {
      i.loading = 'eager';
      return i.decode();
    })));
    console.log('Early paint, direct refresh, slow fallback, mobile covers, cached navigation and offline home OK');
  } finally {
    release();
    await browser.close();
    server.close();
  }
}
test().catch(e => { console.error(e); process.exitCode = 1; });
