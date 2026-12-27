const cacheName='synapse-04'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./app.mjs','./style.css','./engine.mjs','./normal.html','./normal-ui.mjs','./normal.mjs','./player.mjs','./fold.mjs','./lab.css','./library.html','./library.mjs','./library-ui.mjs','./ranking.html','./ranking.mjs','./ranking-ui.mjs'])))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
  if(e.request.method==='GET')e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
}
