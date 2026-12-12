const CACHE_NAME = 'roulette-simulator-v36.3';
const CORE = ['./','./index.html','./locales.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('roulette-simulator-') && k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==='navigate') {e.respondWith(fetch(r).then(async response=>{if(response.ok){const c=await caches.open(CACHE_NAME);await c.put(r,response.clone());}return response;}).catch(async()=>await caches.match(r)||await caches.match('./index.html')||Response.error()));return;}
 e.respondWith(caches.match(r).then(c=>c||fetch(r)));
});
