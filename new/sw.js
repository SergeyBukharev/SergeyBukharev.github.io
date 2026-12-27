importScripts('/new/offline.js');
const prefix = 'sb-portfolio-';
const cacheName = prefix + offline.version;
const warm = new Map();
const pages = new Set(offline.pages);
const assets = /^\/(?:new\/(?:media\/|fonts\/|(?:[a-z0-9-]+\/){0,2}[\w-]+\.(?:css|js|webp)$)|rknsim2?\/(?:art\/)?[\w-]+\.(?:css|js|woff|svg|webp)$|(?:mechanisms|gutenberg|cv)\/(?:art\/|plough\/)?[\w-]+\.(?:css|js|svg|webp|png)$|test\/case-1\/[\w-]+\.(?:css|js|webp)$)/;
const parallax = offline.parallax || [];

// The first page load is not yet controlled. Seed just the home page and
// open documents. The fetch handler caches other resources as they are used.
self.addEventListener('install', event => event.waitUntil((async () => {
  const open = new Set(['/']);
  for (const client of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) {
    const path = new URL(client.url).pathname;
    if (pages.has(path)) open.add(path);
  }
  const files = new Set(open);
  for (const path of open) {
    for (const url of offline.routes?.[path] || []) {
      const asset = new URL(url, self.location.origin);
      if (asset.origin === self.location.origin && /\.(css|js|woff2?|svg|webp|png)$/.test(asset.pathname) &&
          asset.pathname !== '/new/media/avatars/preview.webp') files.add(asset.href);
    }
  }
  const cache = await caches.open(cacheName);
  await cache.addAll([...files].map(url => new Request(url, {
    cache: open.has(url) ? 'no-cache' : 'default', priority: 'low'
  })));
  await self.skipWaiting();
})()));

async function saveMedia(cache, files) {
  if (self.navigator.connection?.saveData) return;
  const queue = [...files];
  async function next() {
    while (queue.length) {
      const url = queue.shift();
      try {
        if (!await cache.match(url)) await cache.add(new Request(url, { priority: 'low' }));
      } catch { /* A missing image must not block the other cases. */ }
    }
  }
  await Promise.all([next(), next(), next()]);
}

// Keep one previous release as an offline fallback without re-downloading it.
async function olderCaches() {
  return (await caches.keys()).filter(name => name.startsWith(prefix) && name !== cacheName);
}

async function fallback(request) {
  const previous = (await olderCaches()).pop();
  if (previous) return caches.match(request, { cacheName: previous });
}

self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  for (const name of (await olderCaches()).slice(0, -1)) await caches.delete(name);
})()));

function store(cache, request, response) {
  if (response.status !== 200 || response.redirected || response.type !== 'basic' ||
      /no-store|private/.test(response.headers.get('Cache-Control') || '')) return Promise.resolve();
  return cache.put(request, response.clone()).catch(() => {});
}

// Share an in-flight prefetch with a tap. A cached page never waits for it.
self.addEventListener('message', event => {
  if (event.data?.type === 'cache-parallax') {
    event.waitUntil(caches.open(cacheName).then(cache => saveMedia(cache, parallax)));
    return;
  }
  if (event.data?.type !== 'prefetch' || !event.data.url) return;
  const url = new URL(event.data.url, self.location.origin);
  if (url.origin !== self.location.origin || !pages.has(url.pathname) || url.search) return;
  const key = url.href;
  if (Date.now() - warm.get(key)?.time < 45000) return;
  const task = (async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(key);
    if (cached && Date.now() - Date.parse(cached.headers.get('Date')) < 300000) return;
    const response = await fetch(key, { priority: 'low', cache: 'no-cache' });
    if (response.ok && response.headers.get('Content-Type')?.includes('text/html')) {
      await store(cache, key, response);
    }
  })().catch(() => warm.delete(key));
  warm.set(key, { time: Date.now(), task });
  event.waitUntil(task);
});

async function serve(event, page) {
  const request = event.request;
  let cache;
  try { cache = await caches.open(cacheName); } catch { return fetch(request); }
  const url = new URL(request.url);
  const key = page ? url.pathname : request;
  const cached = await cache.match(key);
  const prepared = warm.get(request.url);
  if (prepared) warm.delete(request.url);
  const reuse = page && !url.search && request.cache !== 'reload' && request.cache !== 'no-cache';
  const recent = prepared && Date.now() - prepared.time < 45000;
  // Never delay the Back button or other internal links. On direct entry,
  // give a fast network a chance to replace an old offline snapshot.
  if (reuse && cached) {
    const date = Date.parse(cached.headers.get('Date'));
    const direct = !request.referrer.startsWith(self.location.origin + '/');
    // A just-cached home page can still reference the previous release's modules.
    // Allow a fast refresh on direct entry only. Back navigation stays instant.
    const directHome = direct && (url.pathname === '/' || url.pathname === '/new/');
    if (directHome || (!recent && (!date || Date.now() - date > 300000))) {
      const refresh = fetch(request, { cache: 'no-cache' }).then(response =>
        response.status === 200 && !response.redirected &&
          response.headers.get('Content-Type')?.includes('text/html') ? response : null
      ).catch(() => null);
      event.waitUntil(refresh.then(response => response && store(cache, key, response)));
      if (direct) {
        return await Promise.race([refresh, new Promise(resolve => setTimeout(resolve, 350))]) || cached;
      }
    }
    return cached;
  }
  if (reuse && recent) {
    // A speculative low-priority response can stall on a congested route.
    await Promise.race([prepared.task, new Promise(resolve => setTimeout(resolve, 350))]);
    const response = await cache.match(key);
    if (response) return response;
  }
  if (!page && cached) {
    const age = Date.now() - Date.parse(cached.headers.get('Date'));
    if (age > 86400000) {
      event.waitUntil(fetch(request, { cache: 'no-cache' })
        .then(response => store(cache, request, response)).catch(() => {}));
    }
    return cached;
  }
  // A high-DPI screen can still show the smaller offline variant on a failed fetch.
  const smaller = offline.smaller?.[url.pathname];
  const recover = async () => cached || (smaller && await cache.match(smaller)) || await fallback(key);
  try {
    const options = page ? { cache: 'no-cache' } : {};
    if (page && cached && AbortSignal.timeout) options.signal = AbortSignal.timeout(4000);
    const response = await fetch(request, options);
    if (response.status >= 500) return await recover() || response;
    event.waitUntil(store(cache, key, response));
    return response;
  } catch (error) {
    const saved = await recover();
    if (saved) return saved;
    throw error;
  }
}

// HTML media elements use byte ranges, even for small local videos on iOS.
async function partial(request) {
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range'));
  if (!range) return fetch(request);
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request.url) || await fallback(request.url);
  if (!cached) return fetch(request);
  const blob = await cached.blob();
  const start = Number(range[1]);
  const end = range[2] ? Math.min(Number(range[2]), blob.size - 1) : blob.size - 1;
  if (start > end) return new Response(null, {
    status: 416, headers: { 'Content-Range': 'bytes */' + blob.size }
  });
  return new Response(blob.slice(start, end + 1), {
    status: 206, headers: {
      'Content-Type': blob.type, 'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + blob.size
    }
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && pages.has(url.pathname + '/')) {
    url.pathname += '/';
    event.respondWith(Response.redirect(url, 301));
    return;
  }
  const page = request.mode === 'navigate' && pages.has(url.pathname);
  const pdf = url.pathname === '/cv/sergey-bukharev.pdf';
  const asset = pdf || ((assets.test(url.pathname) || parallax.includes(url.pathname)) &&
    ['image','style','script','font','audio','video'].includes(request.destination));
  if (request.headers.has('Range') && (pdf || offline.media.includes(url.pathname + url.search))) {
    event.respondWith(partial(request));
    return;
  }
  if (!page && !asset) return;
  if (asset && url.search && !/^\?v=[a-f0-9]{8}$/.test(url.search)) return;
  event.respondWith(serve(event, page));
});
