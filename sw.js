// Caches static files only. Form data never touches the cache (the form opens WhatsApp).
const V='snowfort-v2',FILES=["./", "index.html", "offline.html", "css/style.css", "js/main.js", "manifest.webmanifest", "icons/favicon.svg", "icons/icon-192.png", "assets/hero.webp", "assets/gulmarg.webp", "assets/dal.webp", "assets/snowroad.webp", "assets/meadow.webp", "assets/gondola.webp", "assets/cabin.webp", "assets/tent2.webp", "assets/binoc.webp", "assets/camera.webp", "assets/flake.webp", "assets/hiker.webp", "assets/banner.webp", "assets/drung.webp", "assets/sonamarg.webp", "assets/tangmarg.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('offline.html'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put(r,c));return x})));
});
