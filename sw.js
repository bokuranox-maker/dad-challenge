const CACHE="dad-challenge-v3-0-3";
const ASSETS=["./", "./index.html", "./manifest.webmanifest", "./dad-challenge-splash.png", "./dad-challenge-complete.png", "./level_1.png", "./level_10.png", "./level_20.png", "./level_30.png", "./level_40.png", "./level_50.png", "./level_60.png", "./level_70.png", "./level_80.png", "./level_90.png", "./level_100.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
