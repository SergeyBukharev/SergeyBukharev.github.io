// Use real pointer events to exercise the snow resting on a link and flying over the page.
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const root = path.resolve(__dirname, '..');

// Hovering a snowball off a ledge is different from grabbing and throwing it.
async function sweepEdge(page, cover, side, gap, pause, overshoot = 56) {
  const { x, y, width } = await cover.boundingBox();
  const edge = side > 0 ? x + width : x;
  const row = y - 5;
  await page.mouse.move(edge - side * 245, row);
  await page.mouse.move(edge - side * gap, row, { steps: 11 });
  if (pause) await page.waitForTimeout(pause);
  await cover.evaluate(el => { window.edgeBall = el.querySelector('.snowball'); });
  await page.mouse.move(edge + side * overshoot, row);
  // Offscreen WebKit can take over 100ms per frame. Sample the actual drop.
  await page.waitForFunction(y => {
    const ball = window.edgeBall;
    return ball?.isConnected && ball.getBoundingClientRect().top > y;
  }, y, { timeout: 4000 });
  const pos = await page.evaluate(() => {
    const ball = window.edgeBall;
    if (!ball?.isConnected) return null;
    const r = ball.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    return { x, y, hit: document.elementFromPoint(x, y) === ball, flying: !ball.closest('.snow-drift') };
  });
  assert(pos?.flying, 'A sweep must still drop the snowball after a pause or a sparse pointer event');
  assert(pos.hit && pos.y > row, 'The falling ball must be visible and catchable below the ledge');
  assert(Math.abs(pos.x - edge) < 100, 'A nudge must not fling the ball sideways');
  await page.mouse.move(edge + side * 100, row - 60);
}

async function run(engine) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 }, serviceWorkers: 'block' });
    page.setDefaultTimeout(8000);
    const home = 'https://buharev.site/';
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const file = path.resolve(root, '.' + url.pathname.replace(/\/$/, '/index.html'));
      if (!url.href.startsWith(home) || !file.startsWith(root + path.sep)) return route.abort();
      return route.fulfill({ path: file });
    });
    await page.goto(home);
    await page.locator('#avatar').click();
    const cover = page.locator('.featured .visual').first();
    const ball = cover.locator('.snowball');
    await cover.evaluate(el => scrollTo({ top: scrollY + el.getBoundingClientRect().top - 315, behavior: 'instant' }));
    await cover.locator('.snow-drift').waitFor();
    const { x, y } = await cover.boundingBox();
    await page.mouse.move(x + 70, y - 6);
    await page.mouse.move(x + 155, y - 6, { steps: 7 });
    await page.waitForTimeout(350);
    assert.equal(await ball.count(), 1, 'The snow needs a persistent, grabbable surface');
    const small = await ball.boundingBox();
    await page.mouse.move(x + 155, y - 94);
    await page.mouse.move(x + 302, y - 94);
    await page.mouse.move(x + 302, y - 6);
    await page.mouse.move(x + 446, y - 6, { steps: 9 });
    await page.mouse.move(x + 446, y - 94);
    await page.waitForTimeout(450);
    const large = await ball.boundingBox();
    assert(large.width > small.width + 4, 'Separated sweeps should combine their snow');
    await page.waitForTimeout(4900);
    assert.equal((await ball.boundingBox()).width, large.width, 'Idle snow must not melt');
    const cx = large.x + large.width / 2, cy = large.y + large.height / 2;
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx - 80, cy - 85, { steps: 6 });
    await page.waitForTimeout(120);
    const carried = await page.locator('.snowball').boundingBox();
    assert(Math.abs(carried.x - large.x + 80) < 4 && Math.abs(carried.y - large.y + 85) < 4);
    await page.mouse.move(cx + 35, cy - 140, { steps: 4 });
    await page.mouse.up();
    // Park outside the column so scrolling does not hover and prefetch links.
    await page.mouse.move(30, 80);
    const flight = await page.evaluate(async () => {
      const el = document.querySelector('.snow-flight .snowball');
      const start = scrollY, end = document.scrollingElement.scrollHeight;
      const samples = [];
      let offscreen = false, followed = false, maxHeight = end;
      while (el?.isConnected && samples.length < 720) {
        const { x, top, bottom } = el.getBoundingClientRect();
        samples.push({ x, top: top + scrollY, bottom: bottom + scrollY });
        maxHeight = Math.max(maxHeight, document.scrollingElement.scrollHeight);
        // Let the entire ball leave the initial viewport, then follow it to the footer.
        if (top > innerHeight + 50) offscreen = true;
        if (offscreen && top > innerHeight * .62) {
          scrollBy({ top: top - innerHeight * .38, behavior: 'instant' });
        }
        if (scrollY > start + innerHeight && top > 0 && bottom < innerHeight) followed = true;
        await new Promise(requestAnimationFrame);
      }
      scrollTo({ top: start, behavior: 'instant' });
      return {
        ended: !el?.isConnected, frames: samples.length,
        end, maxHeight, offscreen, followed,
        right: Math.max(...samples.map(p => p.x)),
        bottom: Math.max(...samples.map(p => p.bottom))
      };
    });
    assert(flight.frames > 4 && flight.ended);
    assert(flight.right > large.x + 60, 'Flick velocity should continue after release');
    assert(flight.bottom >= flight.end, 'Last visible edge ' + flight.bottom + ', document ends at ' + flight.end);
    assert(flight.offscreen && flight.followed, 'The ball must remain catchable after scrolling');
    assert.equal(flight.maxHeight, flight.end, 'Flight must not extend the page');
    assert.equal(page.url(), home);
    await page.mouse.move(x + 525, y - 6);
    await ball.waitFor();
    // A slow release in open air should fall. Catch it again before it leaves.
    const pick = async el => {
      const box = await el.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
    };
    await pick(ball);
    await page.mouse.move(x + 326, y - 52, { steps: 5 });
    await page.waitForTimeout(180);
    await page.mouse.up();
    // Press again immediately while the falling ball is still under the cursor.
    await page.mouse.down();
    const falling = page.locator('.snow-flight .snowball');
    await falling.waitFor({ timeout: 1000 });
    await page.mouse.move(x + 225, 120);
    await page.waitForTimeout(450);
    const caught = await falling.boundingBox();
    assert(caught && Math.abs(caught.y + caught.height / 2 - 120) < 24, 'Re-grab mid-flight');
    await page.mouse.move(x + 240, y - 10);
    await page.waitForTimeout(160);
    await page.mouse.up();
    await ball.waitFor();
    assert.equal(await falling.count(), 0);
    assert.equal(page.url(), home);
    await sweepEdge(page, cover, -1, 50, 0);
    await sweepEdge(page, cover, 1, 4, 260);
    await sweepEdge(page, cover, -1, 3, 0);
    await sweepEdge(page, cover, 1, 8, 0, 0); // The last event lands exactly on the edge.
    await page.keyboard.press('Control+ArrowRight');
    await page.waitForSelector('body:not(.snowing)');
    assert.equal(await page.locator('.snowball, .snow-powder').count(), 0);
    assert.deepEqual(errors, []);
    console.log(engine.name(), { small: small.width, large: large.width, flight });
  } finally {
    await browser.close();
  }
}
(async () => { for (const engine of [chromium, webkit]) await run(engine); })()
  .catch(e => { console.error(e); process.exitCode = 1; });
