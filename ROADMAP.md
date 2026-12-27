# Acceptance gates

Each boundary preserves prior cases, includes a small hand-checkable example, annotated Python, regression and integration tests, phone and desktop inspection, accessibility and offline checks, review findings and a resumable record. Later stages are planned until verified.

| Stage | Acceptance demonstration |
|---|---|
| M0 Foundation | Serve static shell, inspect execution mode and state, reproduce tests, review privacy, teaching, data and retrieval contracts. |
| M1 First search | Walk three strings line by line. Inspect list, assignment, both uses of in, true and false branches, indentation and print. Edit ten notes, reset, miss by case, match substrings, repair, predict, write and transfer. Save, resume offline and round-trip attempts. |
| M2 Normalisation | Compare lower and casefold on Straße, strip edges, replace punctuation, split and join tokens. Contrast word and substring results. Inspect lost information and reproduce settings. |
| M3 Ranking | Return counts from a function using dictionaries, compare Counter, explain scores and stable tie sorting. Verify repeated and missing terms. |
| M4 Library | Ingest paste, UTF-8 TXT, structured JSON and quoted CSV. Teach pathlib and JSON. Persist identifiers and metadata across reload. Reject malformed and large files safely. Test deletion and backup. |
| M5 Chunking | Inspect indexed slices beside source spans. Compare words, sentences and paragraphs. Vary overlap and size, reject invalid strides, measure duplication and split evidence. |
| M6 TF-IDF | Count terms and document frequencies in three texts. Display ratios, log weights and vectors. Match a documented scikit-learn configuration numerically. |
| M7 BM25 | Inspect per-term length correction and saturation under k1 and b. Compare rank changes against counts and TF-IDF. Test empty corpus. |
| M8 Vectors | Derive dot products, norms, cosine and Euclidean distances by hand and NumPy. Vary K. Handle zero and incompatible dimensions. Distinguish projection from features. |
| M9 Embeddings | Compare literal retrieval with genuine local or recorded Python inference. Document tokenizer, pooling, model revision, dimensions and failures. Reject incompatible inputs. |
| M10 Index | Persist versioned vectors and metadata filters. Check exact neighbours against exhaustive results after adds, edits, interruption and deletion. Measure storage. Explain approximate indexes and FAISS. |
| M11 Hybrid | Compare normalised weighted scores with reciprocal rank fusion. Show candidate movement, weights at both extremes and constant-score handling. |
| M12 Rerank | Contrast separate and joint encoding, inspect before and after positions, bound window size, measure cost and show a missed candidate. |
| M13 Context | Build and show exact prompt strings and provenance. Demonstrate ordering, duplicate removal, truncation and budget exclusions with explicit counting units. |
| M14 RAG | With no model show evidence and exact context. With explicit local opt-in label genuine inference, sources and unsupported claims. Exercise refusal, timeout and contradiction. |
| M15 Evaluation | Freeze labelled development and held-out splits. Verify precision, recall, hits, MRR and NDCG by hand. Report latency and memory separately from citation support and hallucinations. |
| M16 Personal engine | Search collections offline, inspect sources, history and configuration. Round-trip data and export research notes. Assess Bley and llama.cpp compatibility read-only and document phone limits. |
| M17 Capstone | Require independent Python, collection preparation, chunks, keyword baseline, embedding choice, evaluation, failure diagnosis, revised retrieval, context and support checks. Reproduce the report and qualify all cases against main. |
