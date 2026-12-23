const CACHE="voicetag-hk-v1.0.0";
const ASSETS=["./","index.html","manifest.webmanifest","version.json","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","vendor/qrcode.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(k=>k.put("index.html",c));return r}).catch(()=>caches.match("index.html")))}else{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))}});
