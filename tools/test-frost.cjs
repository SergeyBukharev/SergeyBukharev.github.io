// node tools/test-frost.cjs (Chromium, WebKit and Playwright)
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const root = path.resolve(__dirname,'..');

async function test(engine, mode) {
  const mobile = mode === 'fallback';
  const browser = await engine.launch(engine === chromium ? {args:['--enable-unsafe-swiftshader']} : {});
  try {
    const page = await browser.newPage({
      viewport: mobile ? {width:375,height:812} : {width:1280,height:800},
      isMobile:mobile, hasTouch:mobile, serviceWorkers:'block',
      reducedMotion:mode === 'still' ? 'reduce' : 'no-preference'
    });
    const errors = [], requests = [];
    page.setDefaultTimeout(8500);
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
      const url = new URL(route.request().url());
      const file = path.resolve(root,'.'+url.pathname.replace(/\/$/,'/index.html'));
      if (!file.startsWith(root+path.sep) || url.hostname !== 'buharev.site') return route.abort();
      if (url.pathname === '/new/frost.js') requests.push(url.search);
      return route.fulfill({path:file});
    });
    await page.addInitScript(mode=>{
      const fallback = mode === 'fallback';
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type,...args) {
        if (fallback && type.startsWith('webgl')) return null;
        return getContext.call(this,type,...args);
      };
      window.framesDrawn = 0;
      if (!fallback) {
        const gl = WebGL2RenderingContext.prototype;
        // Cover hardware playback on hosts with software WebGL.
        const ext = gl.getExtension;
        if (mode === 'gpu') gl.getExtension = function(name) {
          return name === 'WEBGL_debug_renderer_info' ? null : ext.call(this,name);
        };
        if (mode === 'software') {
          const parameter = gl.getParameter;
          gl.getExtension = function(name) {
            return name === 'WEBGL_debug_renderer_info' ? {UNMASKED_RENDERER_WEBGL: 0x9246} : ext.call(this,name);
          };
          gl.getParameter = function(id) {
            return id === 0x9246 ? 'SwiftShader' : parameter.call(this,id);
          };
        }
        const draw = gl.drawArrays;
        gl.drawArrays = function(...args) {
          if (this.canvas.closest('.winter')) window.framesDrawn++;
          return draw.apply(this,args);
        };
      }
    }, mode);
    await page.goto('https://buharev.site/' + (mobile?'new/':''));
    assert.equal(requests.length,0);
    const on = () => page.keyboard.press('Control+ArrowLeft');
    const off = () => page.keyboard.press('Control+ArrowRight');
    if (mobile) await page.tap('#avatar'); else await page.click('#avatar');
    const layer=page.locator('.winter canvas');
    await layer.waitFor({timeout:3500});
    const info=()=>layer.evaluate(el=>[el.width,el.height,getComputedStyle(el).pointerEvents]);
    assert.match(requests[0],/^\?v=[a-f0-9]{8}$/);
    const [width,height,pointer]=await info();
    assert(width >= 320 && height > 0 && width*height <= 2400000);
    assert.equal(pointer,'none');
    assert.equal(await layer.count(),1);
    if (mobile) {
      const style = await layer.evaluate(el=>getComputedStyle(el).animationName);
      assert.equal(style,'chill');
    }
    if (mode==='gpu') {
      await page.waitForFunction(()=>window.framesDrawn>=3);
      await off();
      await page.waitForSelector('.thawing');
      await page.waitForTimeout(180);
      const frozen = await page.evaluate(()=>window.framesDrawn);
      await page.waitForTimeout(140);
      assert.equal(await page.evaluate(()=>window.framesDrawn),frozen);
      await on();
      await page.waitForFunction(n=>window.framesDrawn>n,frozen);
      assert.equal(await layer.count(),1);
    }
    if (mode==='still' || mode==='software') {
      await page.waitForTimeout(400);
      const n=await page.evaluate(()=>window.framesDrawn);
      assert.equal(n,1,'A still frame should only be drawn once');
      await page.waitForTimeout(230);
      assert.equal(await page.evaluate(()=>window.framesDrawn),n);
    }
    await page.setViewportSize({width:810,height:450});
    await page.waitForFunction(w=>document.querySelector('.winter canvas')?.width!==w,width);
    await page.click('#theme');
    await page.waitForTimeout(200);
    if (mode==='gpu') {
      await layer.evaluate(el=>el.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
      await page.waitForFunction(()=>!!document.querySelector('.winter canvas')?.getContext('2d'));
    }
    await off();
    await page.waitForSelector('body:not(.snowing)');
    assert.equal(await layer.count(),0);
    await on();
    await layer.waitFor();
    assert.equal(requests.length,1);
    assert.equal(await page.locator('.other .snow-drift').count(),0);
    assert.deepEqual(errors,[]);
    console.log(engine.name(), mode, width, height, 'OK');
  } finally { await browser.close(); }
}
(async()=>{
  await test(chromium,'gpu');
  await test(chromium,'software');
  await test(webkit,'fallback');
  await test(chromium,'still');
})().catch(e=>{console.error(e);process.exitCode=1;});
