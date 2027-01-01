const VERSION="e9761218950c",FILES=["icon-192.png?v=9cce41e79989","icon-512.png?v=4b56ce95dbb3","manifest.webmanifest","assets.css?v=37031d41b595","game.js?v=766c71bba968","loading.css?v=bb2c35256903","boot.js?v=27e210be5fcc","index.html"];
// Build prepends VERSION and FILES. A second copy mounted elsewhere on
// the same domain must have an independent cache and lifecycle.
const root=self.registration.scope;
const prefix='parallax:'+root+':',name=prefix+VERSION;
const index=new URL('index.html',root).href;
const allow=new Set(FILES.map(file=>new URL(file,root).href));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(name);
    const requests=Array.from(allow,url=>new Request(url,{
      cache:new URL(url).searchParams.has('v')?'force-cache':'reload'
    }));
    await cache.addAll(requests);
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==name).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||event.request.headers.has('Range'))return;
  const url=new URL(event.request.url);
  if(url.origin!==location.origin)return;
  if(event.request.mode==='navigate')url.search='';
  const key=url.href===root?index:url.href;
  if(!allow.has(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(name);
    return await cache.match(key)||fetch(event.request);
  })());
});
