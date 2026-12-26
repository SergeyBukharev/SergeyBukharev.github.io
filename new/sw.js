importScripts('/new/offline.js');
const cacheName = 'sb-portfolio-' + offline.version;
const warm = new Map();
const pages = new Set(offline.pages);
const assets = /^\/(?:new\/(?:media\/|fonts\/|(?:[a-z0-9-]+\/){0,2}[\w-]+\.(?:css|js|webp)$)|rknsim2?\/(?:art\/)?[\w-]+\.(?:css|js|woff|webp)$|(?:mechanisms|gutenberg|testus)\/(?:art\/|plough\/)?[\w-]+\.(?:css|js|svg|webp|png)$|test\/case-1\/[\w-]+\.(?:css|js|webp)$)/;
const parallax = offline.parallax || [];

// Install the HTML, fonts, styles and scripts together. If an update is
// interrupted, the previous worker can still serve a complete portfolio.
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  const files = [...offline.pages, ...offline.core];
  await cache.addAll(files.map(url => new Request(url, { cache: 'no-cache', priority: 'low' })));
  await self.skipWaiting();
})()));

async function saveMedia(cache, files = offline.media) {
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

self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  const cache = await caches.open(cacheName);
  await saveMedia(cache);
  for (const name of await caches.keys()) {
    if (name.startsWith('sb-portfolio-') && name !== cacheName) await caches.delete(name);
  }
})()));

function store(cache, request, response) {
  if (response.status !== 200 || response.redirected || response.type !== 'basic' ||
      /no-store|private/.test(response.headers.get('Cache-Control') || '')) return Promise.resolve();
  return cache.put(request, response.clone()).catch(() => {});
}

// Share an in-flight prefetch with a tap. Never reuse a speculative page
// beyond 45 seconds. Subsequent visits check the server for newer HTML.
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
  const prepared = warm.get(request.url);
  if (page && prepared) {
    warm.delete(request.url);
    if (Date.now() - prepared.time < 45000) {
      await prepared.task;
      const response = await cache.match(request);
      if (response) return response;
    }
  }
  const key = page ? new URL(request.url).pathname : request;
  const cached = await cache.match(key);
  if (!page && cached) {
    const age = Date.now() - Date.parse(cached.headers.get('Date'));
    if (age > 86400000) {
      event.waitUntil(fetch(request, { cache: 'no-cache' })
        .then(response => store(cache, request, response)).catch(() => {}));
    }
    return cached;
  }
  try {
    const options = page ? { cache: 'no-cache' } : {};
    if (page && cached && AbortSignal.timeout) options.signal = AbortSignal.timeout(4000);
    const response = await fetch(request, options);
    if (response.status >= 500 && cached) return cached;
    event.waitUntil(store(cache, key, response));
    return response;
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
}

// HTML media elements use byte ranges, even for small local videos on iOS.
async function partial(request) {
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range'));
  if (!range) return fetch(request);
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request.url);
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
  const asset = (assets.test(url.pathname) || parallax.includes(url.pathname)) &&
    ['image','style','script','font','audio','video'].includes(request.destination);
  if (request.headers.has('Range') && offline.media.includes(url.pathname + url.search)) {
    event.respondWith(partial(request));
    return;
  }
  if (!page && !asset) return;
  if (asset && url.search && !/^\?v=[a-f0-9]{8}$/.test(url.search)) return;
  event.respondWith(serve(event, page));
});
