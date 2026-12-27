const cacheName='synapse-16'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./app.mjs','./style.css','./engine.mjs','./normal.html','./normal-ui.mjs','./normal.mjs','./player.mjs','./fold.mjs','./lab.css','./research.html','./research.mjs','./research-ui.mjs','./research-worker.mjs','./evaluation.html','./evaluation.mjs','./evaluation-ui.mjs','./rag.mjs','./rag-ui.mjs','./context.mjs','./context-ui.mjs','./stages.mjs','./rerank.mjs','./pipeline.html','./pipeline.mjs','./hybrid.mjs','./database.html','./indexing.mjs','./database-ui.mjs','./index-worker.mjs','./embeddings.html','./embeddings.mjs','./embeddings-ui.mjs','./model.mjs','./vectors.html','./vectors.mjs','./vectors-ui.mjs','./bm25.html','./bm25.mjs','./bm25-ui.mjs','./tfidf.html','./tfidf.mjs','./tfidf-ui.mjs','./recorded.mjs','./chunks.html','./chunks.mjs','./chunks-ui.mjs','./library.html','./library.mjs','./library-ui.mjs','./ranking.html','./ranking.mjs','./ranking-ui.mjs'])))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
  if(e.request.method==='GET')e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
}
