// Run when the source portraits change. Requires sharp. Then run build-portfolio.mjs.
const sharp = require('sharp');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..', 'new');
const folder = path.join(root, 'media', 'avatars');
const script = path.join(root, 'avatars.js');
async function strip(numbers, width, height) {
  const tiles = await Promise.all(numbers.map(async (number, i) => ({
    input: await sharp(path.join(folder, String(number).padStart(2, '0') + '.webp'))
      .resize(width, height, { fit: 'contain', background: '#0000' }).png().toBuffer(),
    left: i * width, top: 0
  })));
  return sharp({ create: { width: width * numbers.length, height, channels: 4, background: '#0000' } })
    .composite(tiles).webp({ quality: 68, alphaQuality: 68, effort: 6 }).toBuffer();
}

async function build() {
  const code = fs.readFileSync(script, 'utf8');
  const numbers = fs.readdirSync(folder).filter(n => /^\d+\.webp$/.test(n))
    .map(n => parseInt(n, 10)).sort((a,b) => a - b);
  if (numbers.some((n,i) => n !== i + 1)) throw Error('Missing portrait');
  // Half as many poses per desktop request to limit transfer and decode spikes.
  for (const [prefix, size, w, h] of [['', 16, 72, 124], ['d', 8, 136, 234]]) {
    for (let i = 0; i < numbers.length; i += size) {
      const data = await strip(numbers.slice(i, i + size), w, h);
      fs.writeFileSync(path.join(folder, 'strip-' + prefix + i / size + '.webp'), data);
    }
  }
  // First four steps and both theme variants of the backwards step.
  const ids = JSON.parse(code.match(/const instantIds = (\[[^\]]+\]);/)[1]);
  const small = await strip(ids.map(id => id + 1), 136, 234);
  fs.writeFileSync(script, code.replace(/starter\.src = 'data:image\/webp;base64,[^']*';/,
    "starter.src = 'data:image/webp;base64," + small.toString('base64') + "';"));
}
build().catch(e => { console.error(e); process.exitCode = 1; });
