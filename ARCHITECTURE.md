# Architecture
Static HTML and CSS with native ES modules run on a static host including Vercel. app.mjs owns navigation, experiment copies, playback and local session state. engine.mjs builds ordered snapshots independently of rendering. Input changes cancel playback and invalidate all frames. reference.py is an independent local oracle. sw.js precaches only shell assets. Change the cache version with every asset release.

Keep small synchronous cases bounded. Move collection and vector operations into cancellable workers with version checks. Use IndexedDB transactions for larger records and invalidate dependent artifacts on deletion. Group library, inspector and chunking under sources, embedding and pipeline under retrieval, context and generation under RAG, evaluation and challenges under practice. Expose only working tools.

Future local adapters accept explicit endpoint, model revision, selected text and cancellation signal. Return labelled output, source IDs and timing or an error. Never auto-discover Bley or send content without opt-in.
Vector artifacts share the collection transaction. Store only after verifying the source snapshot, invalidate on every edit and reject model mismatches on load. BroadcastChannel refreshes live pages on supported browsers.

Multiple execution players scope their buttons and timers to individual hosts. Keep query-dependent traces separate from fixed practice examples. Reranking accepts a bounded positive-score window and carries the original source position and pre-rerank rank. Compute cost is measured in pair checks and browser elapsed time, not inferred model latency.
