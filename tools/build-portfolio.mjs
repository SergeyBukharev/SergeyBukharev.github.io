// Run from the repository root after updating new/ or rknsim/.
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const read = path => readFileSync(path, 'utf8').replace(/\r\n/g, '\n');
const write = (path, contents) => {
  if (!existsSync(path) || read(path) !== contents) writeFileSync(path, contents);
};
const digest = value => createHash('sha256').update(value).digest('hex').slice(0, 8);
const pages = ['/'];
const routes = {};
const core = new Set(), media = new Set();
const snapshot = createHash('sha256');
const engine = digest(read('rknsim/engine.js'));
write('rknsim/game.js', read('rknsim/game.js').replace(/\.\/engine\.js\?v=[a-f0-9]{8}/, './engine.js?v=' + engine));
// Hash the courtyard dependencies before hashing their importers.
for (const module of ['yard','game']) {
  const name = 'rknsim2/' + module + '.js';
  write(name, read(name).replace(/\.\/([\w-]+\.js)\?v=[a-f0-9]{8}/g,
    (_, file) => './' + file + '?v=' + digest(read('rknsim2/' + file))));
}
const files = readdirSync('new', { recursive: true }).filter(f => f.endsWith('index.html')).sort()
  .map(f => 'new/' + f.replaceAll('\\', '/'));
// The original case files remain available at bookmarked /new/ URLs.
// Publish the same cases at the root and resolve local assets against their source.
const isCase = html => /<html\b[^>]*\bdata-project=/.test(html);
const cases = files.filter(file => isCase(read(file)));
const casePaths = new Set(cases.map(file => '/' + file.slice(0, -10)));
function publishCase(dir, html) {
  const publicDir = dir.slice('/new/'.length);
  const target = publicDir + 'index.html';
  if (existsSync(target) && !isCase(read(target))) {
    throw Error('Case URL already occupied, archive the previous page first: /' + publicDir);
  }
  const page = html.replaceAll('https://sergeybukharev.github.io/', 'https://buharev.site/')
    .replace(/\/new\/(?:[\w-]+\/)+(?=["#])/g, path =>
      casePaths.has(path) ? path.slice(4) : path)
    .replace(/\b(src|href)="([a-z0-9-]+\.(?:css|js|webp)(?:\?[^"]+)?)"/g, '$1="' + dir + '$2"');
  mkdirSync(publicDir, { recursive: true });
  write(target, page);
  pages.push('/' + publicDir);
  snapshot.update(page);
}
files.push('cv/index.html', 'rknsim/index.html', 'rknsim2/index.html', 'test/case-1/index.html', 'mechanisms/index.html',
  'mechanisms/plough/index.html', 'gutenberg/index.html');
for (const file of files) {
  const dir = '/' + file.slice(0,-10);
  const route = new Set();
  const url = new URL(dir, 'https://portfolio.invalid');
  const html = read(file).replace(/((?:src|href)=")([^"]+\.(?:js|css))\?v=[a-f0-9]{8}"/g,
    (_,prefix,src) => prefix + src + '?v=' + digest(read(new URL(src,url).pathname.slice(1))) + '"')
    .replace(/href="(\/cv\/[\w-]+\.pdf)\?v=[a-f0-9]{8}"/g,
      (_, src) => 'href="' + src + '?v=' + digest(readFileSync(src.slice(1))) + '"');
  write(file,html);
  if (dir === '/new/') write('index.html',html);
  if (casePaths.has(dir)) publishCase(dir, html);
  pages.push(dir);
  snapshot.update(html);
  for (const [,reference] of html.matchAll(/\b(?:src|poster|href)="([^"]+)"/g)) {
    const resource = new URL(reference,url);
    if (resource.origin !== url.origin || !/^\/(?:cv|new|rknsim2?|mechanisms|gutenberg|test\/case-1)\//.test(resource.pathname)) continue;
    const key = resource.pathname + resource.search;
    if (resource.pathname === '/new/media/contents.svg') route.add(key);
    if (/\.(css|js|woff2?)$/.test(resource.pathname)) {
      core.add(key);
      route.add(key);
    }
    // Full resolution originals are fetched on demand. The gallery can use its inline preview offline.
    else if (/\.(svg|webp|png|mp4|webm)$/.test(resource.pathname) && (!resource.pathname.includes('/full/') || html.includes('src="' + reference + '"'))) media.add(key);
    if (dir === '/new/' && (resource.pathname === '/rknsim2/icon.webp' ||
        /^\/new\/media\/(cards\/|avatars\/01\.webp|(?:rknsim|research)\.webp|(?:percent|next|theme)\.svg)/.test(resource.pathname))) route.add(key);
    if (dir === '/cv/' && /\.(webp|svg)$/.test(resource.pathname)) route.add(key);
  }
  // Bootstrap the open documents. Cache other pages and media as they are used.
  if (dir === '/new/') {
    // The winter artwork is requested only when Santa is selected.
    for (const name of ['frost', 'flakes', 'snowcap']) media.add('/new/media/' + name + '.svg');
    for (const [, src] of html.matchAll(/(\/new\/media\/cards\/[\w-]+\.webp) \d+w/g)) {
      media.add(src);
      route.add(src);
    }
  }
  if (html.includes('/new/fonts.css')) {
    const weights = dir === '/cv/' ? [600] : dir === '/new/' ? [400, 500] : [500];
    for (const subset of ['latin', 'cyrillic']) {
      route.add('/new/fonts/sans-' + subset + '.woff2');
      for (const weight of weights) route.add('/new/fonts/' + subset + '-' + weight + '.woff2');
    }
  }
  routes[dir] = [...route];
  if (dir === '/new/') routes['/'] = routes[dir];
  if (casePaths.has(dir)) routes[dir.slice(4)] = routes[dir];
}
// The portrait background and upgrade icons are chosen at runtime.
for (const name of readdirSync('rknsim/art').sort()) {
  if (!name.endsWith('.webp') || name === 'preview.webp') continue;
  const art = '/rknsim/art/' + name;
  media.add(art);
  // Include the shop icons on first install, without the original game's scenery.
  if (name !== 'sky.webp' && name !== 'mobile.webp') routes['/rknsim2/'].push(art);
}
// The lunar shop and awards share a small set of pixel icons.
for (const file of readdirSync('rknsim2').filter(name => name.endsWith('.svg')).sort()) {
  const icon = '/rknsim2/' + file;
  media.add(icon);
  routes['/rknsim2/'].push(icon);
}
// Keep desktop scenery out of the shared mobile and portfolio precache.
const parallax = readdirSync('rknsim/art/layers').filter(name => name.endsWith('.webp')).sort()
  .map(name => '/rknsim/art/layers/' + name);
for (const [,path] of read('new/fonts.css').matchAll(/url\("([^"]+.woff2)"\)/g)) core.add('/new/' + path);
const atlas = read('new/avatars.js').match(/const version = '([^']+)'/)[1];
media.add('/new/media/avatars/preview.webp' + atlas);
for (let i=1;i<=3;i++) media.add('/new/media/avatars/tap-' + i + '.mp3');
for (const url of [...core, ...media, ...parallax]) {
  const file = url.slice(1).split('?')[0];
  if (!existsSync(file)) throw Error('Missing offline file ' + file);
  snapshot.update(url);
  if (!/\.(js|css)$/.test(file)) snapshot.update(readFileSync(file));
}
const data = {version: snapshot.digest('hex').slice(0,12), pages, core: [...core].sort(), media: [...media].sort(), parallax, routes};
write('new/offline.js','// Generated by node tools/build-portfolio.mjs\nconst offline = '+JSON.stringify(data,null,2)+';\n');
console.log(data.version, pages.length,'pages',core.size,'resources',media.size,'media');
