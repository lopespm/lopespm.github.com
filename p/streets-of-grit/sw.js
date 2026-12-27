
const prefix="grit:"+self.registration.scope+":"
const name=prefix+"1798393488891"
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["index.html","manifest.webmanifest","zh-CN.webmanifest","assets/font-license.txt","assets/grit192.png","assets/grit512.png","assets/phaser-license.txt","assets/streets-of-grit.png"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(async c=>await c.match(e.request.mode==='navigate'?'./index.html':e.request)||fetch(e.request)))}
