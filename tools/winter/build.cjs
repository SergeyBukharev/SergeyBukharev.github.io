// From the repository root: node tools/winter/build.cjs
// Build-only dependencies: three@0.180.0 esbuild@0.25.10 sharp@0.35.6 playwright@1.65.1
// Chromium is needed to render the transparent, motion-free poster.
const path = require('node:path');
const fs = require('node:fs');
const esbuild = require('esbuild');
const {chromium} = require('playwright');
const sharp = require('sharp');

async function build() {
  const three = path.dirname(path.dirname(require.resolve('three')));
  const bundle = entry => esbuild.buildSync({
    entryPoints: [path.join(__dirname,entry)],
    bundle:true, write:false, format:'esm', minify:true,
    nodePaths:[path.dirname(three)], target:'es2020',
    banner:{js:'/*! Three.js\n'+fs.readFileSync(path.join(three,'LICENSE'),'utf8')+'*/'}
  }).outputFiles[0].text.replace(/[ \t]+$/gm,'');

  const browser = await chromium.launch({args:['--enable-unsafe-swiftshader']});
  try {
    const page = await browser.newPage();
    const png = await page.evaluate(async source => {
      const url = URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
      const {create} = await import(url);
      const canvas = document.createElement('canvas');
      const scene = create(canvas.getContext('webgl2',{alpha:true,antialias:true}));
      scene.resize(2000);
      scene.render(0,0,0);
      return canvas.toDataURL().split(',')[1];
    },bundle('scene.js'));
    await sharp(Buffer.from(png,'base64')).resize(1200,720).webp({quality:91,effort:6}).toFile('404/winter.webp');
    fs.writeFileSync('404/winter.js',bundle('motion.js'));
    fs.copyFileSync('404.html','404/index.html');
  } finally { await browser.close(); }
}
build().catch(err=>{console.error(err);process.exitCode=1;});
