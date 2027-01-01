// Run from the repository root with Playwright + Chromium installed.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8').replace(/\r\n/g, '\n');
const html = read('404.html');
assert.equal(html, read('404/index.html'), 'Preview and fallback must match');
assert.match(html, /<meta name="robots" content="noindex/);
const origin = 'https://portfolio.test';
const missing = origin + '/projects/deep/missing-page/?example=1';
async function test(browser, mode, width, height) {
  const animated = ['strong','motion-change','slow','failure'].includes(mode);
  const page = await browser.newPage({
    viewport: {width, height},
    javaScriptEnabled: mode !== 'noscript',
    reducedMotion: mode === 'reduce' ? 'reduce' : 'no-preference',
    serviceWorkers: 'block'
  });
  const errors = [];
  const requests = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    assert.equal(url.origin, origin);
    requests.push(url.pathname);
    if (url.href === missing) return route.fulfill({status:404,contentType:'text/html; charset=utf-8',body:html});
    if (url.pathname === '/') return route.fulfill({contentType:'text/html',body:'home'});
    if (mode === 'failure' && url.pathname.endsWith('/winter.js')) return route.abort();
    const file = path.resolve(root, '.' + url.pathname);
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) {
      errors.push(url.pathname);
      return route.abort();
    }
    return route.fulfill({path:file});
  });
  await page.addInitScript(({mode,animated}) => {
    Object.defineProperty(navigator, 'hardwareConcurrency', {value:mode === 'weak' ? 2 : 12});
    Object.defineProperty(navigator, 'deviceMemory', {value:mode === 'memory' ? 2 : 8});
    Object.defineProperty(navigator, 'connection', {value:{saveData:mode === 'data'}});
    if (mode === 'noGL') HTMLCanvasElement.prototype.getContext = () => null;
    if (animated) {
      // The CI machine runs SwiftShader. Simulate an accelerated renderer.
      const extension = WebGL2RenderingContext.prototype.getExtension;
      WebGL2RenderingContext.prototype.getExtension = function(name) {
        return name === 'WEBGL_debug_renderer_info' ? null : extension.call(this, name);
      };
      // Keep the virtual frame rate independent of GPU availability in CI.
      const raf = window.requestAnimationFrame.bind(window);
      let now = 0;
      window.requestAnimationFrame = fn => raf(() => fn(now += mode === 'slow' ? 120 : 34));
    }
  }, {mode,animated});
  const response = await page.goto(missing);
  assert.equal(response.status(), 404);
  await page.locator('main img').evaluate(img => img.decode());
  if (animated && mode !== 'failure') {
    await page.mouse.move(width - 1, 40);
    await page.waitForFunction(() => document.querySelector('canvas')?.width, null, {timeout:10000});
    if (mode === 'strong') {
      assert.equal(await page.locator('main img').isVisible(), false);
      await page.locator('canvas').evaluate(c => c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
    }
    if (mode === 'motion-change') await page.emulateMedia({reducedMotion:'reduce'});
    await page.waitForSelector('canvas',{state:'detached', timeout:10000});
  }
  if (mode !== 'noscript') {
    await page.click('#theme');
    await page.click('#language');
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.match(await page.locator('h1').textContent(), /Page not found/);
  }
  assert.equal(requests.includes('/404/winter.js'), animated);
  assert.equal(await page.locator('main img').isVisible(), true);
  assert.equal(await page.locator('.back').getAttribute('href'), '/');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  const home = await page.locator('main a').boundingBox();
  assert.ok(home.y + home.height <= height, mode + ' home link fits');
  if (mode !== 'noscript') {
    const bar = await page.locator('.settings').boundingBox();
    assert.ok(bar.y >= home.y + home.height || bar.x >= home.x + home.width, mode + ' controls clear');
  }
  await page.click(mode === 'strong' ? '.back' : 'main a');
  assert.equal(page.url(), origin + '/');
  assert.deepEqual(errors, []);
  await page.close();
  console.log(mode, width, height, 'OK');
}
(async () => {
  const browser = await chromium.launch({args:['--enable-unsafe-swiftshader']});
  try {
    for (const args of [
      ['weak',320,568], ['memory',390,844], ['data',820,1180], ['reduce',1440,900],
      ['noscript',360,640], ['noGL',667,375], ['failure',1280,720], ['strong',1440,900],
      ['motion-change',412,915], ['slow',360,720]
    ]) await test(browser,...args);
  } finally { await browser.close(); }
})().catch(e => {console.error(e);process.exitCode=1;});
