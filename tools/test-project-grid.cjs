const { chromium, webkit } = require('playwright');
const path = require('node:path');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const site = 'https://buharev.site/';
const root = path.resolve(__dirname, '..');

async function check(engine, widths) {
  const browser = await engine.launch();
  try {
    for (const width of widths) {
      const page = await browser.newPage({viewport:{width,height:850}, serviceWorkers:'block', hasTouch:width<500});
      page.setDefaultTimeout(5000);
      const errors = [];
      page.on('pageerror',e => errors.push(e.message));
      await page.route('**/*', route => {
        const url = new URL(route.request().url());
        const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
        if (!url.href.startsWith(site) || !file.startsWith(root + path.sep) || !fs.existsSync(file)) return route.abort();
        return route.fulfill({ path: file });
      });
      await page.goto(site);
      const cards = page.locator('.other li:visible');
      const button = page.locator('#more-projects');
      assert.equal(await cards.count(),16,'Four rows of four icons');
      assert.equal(await cards.last().locator('a').getAttribute('href'), '/parallax/');
      await page.locator('.other h2').evaluate(e=>e.scrollIntoView({behavior:'instant'}));
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForFunction(()=>[...document.querySelectorAll('.other li:not([hidden]) img')].every(i=>i.naturalWidth>0));
      const layout = () => page.evaluate(() => {
        const links = [...document.querySelectorAll('.other a')].filter(a=>a.offsetWidth);
        const rects = links.map(a=>a.getBoundingClientRect());
        return {
          columns:new Set(rects.map(r=>Math.round(r.left))).size,
          overflow:document.documentElement.scrollWidth>innerWidth,
          broken:links.filter(a=>a.offsetWidth<44||a.offsetHeight<44||a.scrollWidth>a.clientWidth+1||!a.textContent.trim()).map(a=>a.href)
        };
      });
      assert.deepEqual(await layout(), {columns:4,overflow:false,broken:[]});
      assert.equal((await button.innerText()).trim(),'Больше проектов');
      await button.focus();
      await page.keyboard.press('Enter');
      const count = await cards.count();
      assert(count>16);
      assert.equal(await button.getAttribute('aria-expanded'),'true');
      assert(await cards.nth(16).locator('a').evaluate(e=>document.activeElement===e));
      await page.locator('#language').click();
      await page.locator('#theme').click();
      assert.equal((await button.innerText()).trim(),'Show fewer');
      assert.deepEqual(await layout(), {columns:4,overflow:false,broken:[]});
      await button.click();
      assert.equal(await cards.count(),16);
      assert.equal(await button.getAttribute('aria-expanded'),'false');
      await page.goto(site+'new/#parallax');
      await page.locator('#parallax').waitFor();
      assert.equal(await cards.count(),16);
      assert.deepEqual(errors,[]);
      console.log(engine.name(), width, 'grid, labels and controls OK', count);
      await page.close();
    }
  } finally { await browser.close(); }
}
(async()=>{
  await check(chromium,[320,390,1280]);
  await check(webkit,[375,1024]);
})().catch(e=>{console.error(e);process.exitCode=1;});
