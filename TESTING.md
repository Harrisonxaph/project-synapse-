# Reproduce
Use Python 3.12, Node 22+ and Playwright for Python with Chromium on PATH. Run `python3 -m tests.reference_test`, start the README server then run `python3 tests/browser.py`. Use `python3 tests/browser.py webkit` with Playwright WebKit installed. The browser test writes screenshots of fictional fixtures.

Check each boundary at 375, 390, 430, 768, 820, 1024 and 1440 CSS pixels. Compare program states and output, invalidation, keyboard activation, reduced motion, local persistence, export, reset and offline reload. Inspect images. Separately verify touch, zoom, landscape, VoiceOver and storage pressure on real devices before release.
Run python3 -m tests.normal_test and python3 tests/labs.py with the same server for M2. Regenerate fold.mjs using python3 normalise.py under Python 3.12.
M3 adds python3 -m tests.rank_test and the ranking journey in tests/labs.py.
M4 adds python3 -m tests.library_test and offline import, deletion, persistence and recovery in tests/labs.py.
Run python3 -m tests.chunks_test and tests/labs.py for Case 005.
M6 requires scikit-learn 1.8.0 for regeneration with python3 tfidf.py and comparison via python3 -m tests.tfidf_test. The browser has no such dependency.
Run python3 -m tests.bm25_test and tests/labs.py for Case 007.
M8 uses NumPy for python3 -m tests.vectors_test. Pass space-separated page stems to tests/labs.py to run selected cases.
M9 verifies exported inference against the fitted estimator via python3 -m tests.embeddings_test. Numerical libraries can change SVD orientation across versions. Keep generator and recorded output together.
Run python3 -m tests.index_test and python3 tests/labs.py library database. Verify cancellation, reload and cross-tab deletion.
Run python3 -m tests.hybrid_test and python3 tests/labs.py pipeline.
Run python3 -m tests.rerank_test and python3 tests/labs.py pipeline.
Run python3 -m tests.context_test and python3 tests/labs.py pipeline.

M14 uses injected response fixtures, no model call. For live acceptance, start a trusted local llama.cpp chat service with a compatible already-owned model, restrict CORS to the local app and enter its name and port. Inspect exact messages before confirming. Check returned citations, disagreement handling, cancellation and failure recovery. Never weaken browser security.
Run python3 -m tests.rag_test and python3 tests/labs.py pipeline.
Run python3 -m tests.evaluation_test and python3 tests/labs.py evaluation.
Run python3 -m tests.research_test and python3 tests/labs.py research.
