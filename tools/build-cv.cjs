// Run after build-portfolio.mjs with Playwright (Chromium) and sharp installed.
// Only build-time dependencies are needed. The site serves a static, tagged PDF.
const { chromium } = require('playwright');
const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

async function build() {
  const root = path.resolve(__dirname, '..');
  const origin = 'https://buharev.site';
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ serviceWorkers: 'block' });
    await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
    // Use local assets even before publishing. Chrome embeds WebP as large
    // bitmaps in PDF, but can keep opaque JPEG photographs compressed.
    await page.route('**/*', async route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) return route.abort();
      const file = path.resolve(root, '.' + (url.pathname === '/cv/' ? '/cv/index.html' : url.pathname));
      if (!file.startsWith(root + path.sep)) return route.abort();
      if (file.endsWith('.webp')) {
        const body = await sharp(file).flatten({ background: '#fff' }).jpeg({ quality: 94, mozjpeg: true }).toBuffer();
        return route.fulfill({ contentType: 'image/jpeg', body });
      }
      return route.fulfill({ path: file });
    });
    await page.goto(origin + '/cv/');
    const boxes = await page.evaluate(async () => {
      await Promise.all([document.fonts.ready, ...Array.from(document.images, img => img.decode())]);
      return [...document.querySelectorAll('.sheet')].map(sheet => ({
        extraHeight: sheet.scrollHeight - sheet.clientHeight,
        extraWidth: sheet.scrollWidth - sheet.clientWidth,
        margin: sheet.getBoundingClientRect().bottom - sheet.querySelector('footer').getBoundingClientRect().bottom
      }));
    });
    assert.equal(boxes.length, 1, 'The CV should fit on one A4 page');
    assert(boxes.every(box => !box.extraHeight && !box.extraWidth && box.margin >= 28),
      'Check A4 print layout ' + JSON.stringify(boxes));
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
    await fs.writeFile(path.join(root, 'cv/sergey-bukharev.pdf'), pdf);
    console.log('CV, A4,', pdf.length, 'bytes');
  } finally {
    await browser.close();
  }
}
build().catch(error => { console.error(error); process.exitCode = 1; });
