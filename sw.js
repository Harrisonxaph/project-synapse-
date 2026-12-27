const cacheName='synapse-02'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./app.mjs','./style.css','./engine.mjs','./normal.html','./normal-ui.mjs','./normal.mjs','./player.mjs','./fold.mjs','./lab.css'])))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
  if(e.request.method==='GET')e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
}
