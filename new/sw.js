// This worker controls only the static portfolio under /new/.
const cacheName = 'sb-portfolio-v1';
const warm = new Map();
const pages = /^\/new\/(?:[a-z0-9-]+\/){0,2}$/;
const assets = /^\/new\/(?:media\/|fonts\/|(?:[a-z0-9-]+\/){0,2}[\w-]+\.(?:css|js|webp)$)/;

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('sb-portfolio-') && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
    // The first page may already have loaded the shared fonts before activation.
    const cache = await caches.open(cacheName);
    await Promise.allSettled(['sans-latin', 'sans-cyrillic', 'latin-500', 'cyrillic-500'].map(async name => {
      const request = new Request('/new/fonts/' + name + '.woff2', { cache: 'force-cache' });
      if (!await cache.match(request)) await cache.add(request);
    }));
  })());
});

function store(cache, request, response) {
  if (response.status !== 200 || response.redirected || response.type !== 'basic' ||
      /no-store|private/.test(response.headers.get('Cache-Control') || '')) return Promise.resolve();
  return cache.put(request, response.clone()).catch(() => {});
}

// Share an in-flight prefetch with a tap. Never reuse a speculative page
// beyond 45 seconds. Subsequent visits check the server for newer HTML.
self.addEventListener('message', event => {
  if (event.data?.type !== 'prefetch' || !event.data.url) return;
  const url = new URL(event.data.url, self.location.origin);
  if (url.origin !== self.location.origin || !pages.test(url.pathname) || url.search) return;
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
  const cached = await cache.match(request);
  if (!page && cached) {
    const age = Date.now() - Date.parse(cached.headers.get('Date'));
    if (age > 86400000) {
      event.waitUntil(fetch(request, { cache: 'no-cache' })
        .then(response => store(cache, request, response)).catch(() => {}));
    }
    return cached;
  }
  try {
    const response = await fetch(request, page ? { cache: 'no-cache' } : {});
    if (response.status >= 500 && cached) return cached;
    event.waitUntil(store(cache, request, response));
    return response;
  } catch (error) {
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Range')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const page = request.mode === 'navigate' && pages.test(url.pathname) && !url.search;
  const asset = assets.test(url.pathname) && ['image', 'style', 'script', 'font'].includes(request.destination);
  if (!page && !asset) return;
  if (url.search && !/^\?v=[a-f0-9]{8}$/.test(url.search)) return;
  event.respondWith(serve(event, page));
});
