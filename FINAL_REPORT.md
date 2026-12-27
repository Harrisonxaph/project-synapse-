# Synapse · Build 09 · Final qualification

**Ready for code and educational review. Physical-device and live generation qualification remain open.** The stack covers M0 through M17 against main at 9c787539e28b9fc70bfd60670b7e30084a8c1335. No PR was merged, automatic merging was not enabled and no public deployment was made.

## Review and merge

Start at #1. Inspect each Files changed view against the preceding branch, then test the final application from #17. Use a merge commit to bring #1 into main. Keep its branch. Before merging #2, verify GitHub has switched its base to main or manually edit the base to main. Confirm the diff shows only the intended increment and the previous tip is an ancestor of main. Repeat for each remaining PR, oldest first. Do not merge a child into its milestone parent. Avoid squash or rebase merges because descendants retain their parents’ commit identities. Re-run affected checks if any branch changes. No continuing monitoring or retargeting is active.

| Order | Milestone | PR | Head branch |
| --- | --- | --- | --- |
| 01 | M0–M1 | [#1](https://github.com/Harrisonxaph/project-synapse-/pull/1) | `synapse/m01-foundation` |
| 02 | M2 | [#2](https://github.com/Harrisonxaph/project-synapse-/pull/2) | `synapse/m02-normalisation` |
| 03 | M3 | [#3](https://github.com/Harrisonxaph/project-synapse-/pull/3) | `synapse/m03-ranking` |
| 04 | M4 | [#4](https://github.com/Harrisonxaph/project-synapse-/pull/4) | `synapse/m04-library` |
| 05 | M5 | [#5](https://github.com/Harrisonxaph/project-synapse-/pull/5) | `synapse/m05-chunking` |
| 06 | M6 | [#6](https://github.com/Harrisonxaph/project-synapse-/pull/6) | `synapse/m06-tfidf` |
| 07 | M7 | [#7](https://github.com/Harrisonxaph/project-synapse-/pull/7) | `synapse/m07-bm25` |
| 08 | M8 | [#8](https://github.com/Harrisonxaph/project-synapse-/pull/8) | `synapse/m08-vectors` |
| 09 | M9 | [#9](https://github.com/Harrisonxaph/project-synapse-/pull/9) | `synapse/m09-embeddings` |
| 10 | M10 | [#10](https://github.com/Harrisonxaph/project-synapse-/pull/10) | `synapse/m10-index` |
| 11 | M11 | [#11](https://github.com/Harrisonxaph/project-synapse-/pull/11) | `synapse/m11-hybrid` |
| 12 | M12 | [#12](https://github.com/Harrisonxaph/project-synapse-/pull/12) | `synapse/m12-reranking` |
| 13 | M13 | [#13](https://github.com/Harrisonxaph/project-synapse-/pull/13) | `synapse/m13-context` |
| 14 | M14 | [#14](https://github.com/Harrisonxaph/project-synapse-/pull/14) | `synapse/m14-rag` |
| 15 | M15 | [#15](https://github.com/Harrisonxaph/project-synapse-/pull/15) | `synapse/m15-evaluation` |
| 16 | M16 | [#16](https://github.com/Harrisonxaph/project-synapse-/pull/16) | `synapse/m16-personal` |
| 17 | M17 | [#17](https://github.com/Harrisonxaph/project-synapse-/pull/17) | `synapse/m17-capstone` |

## Coverage and review findings

- M0–M3 establish static offline delivery, ordinary Python examples, assignment and loop inspection, Unicode normalisation and stable keyword ranking. Browser computations are labelled separately from Python reference scripts. A highlighting mismatch found in repeated dictionary updates was fixed and tested.
- M4–M5 add local file ingestion, source metadata, transactional deletion and backup, segmentation and exact spans. The CSV parser accepts only the documented two-column subset. No PDF, DOCX or macros. Sentence boundaries are heuristic.
- M6–M10 build from raw counts and natural logs to BM25, geometry, five-dimensional LSA and a persistent exact document index. NumPy and scikit-learn run in Python reference and training scripts. The browser uses native modules, SVG, IndexedDB, workers and a service worker. LSA uses 22 authored training examples, ignores unseen terms and loses order. No FAISS, transformer or approximate search is running.
- M11–M14 expose weighted and reciprocal rank fusion, a transparent phrase reranker, finite context, evidence and an optional loopback chat adapter. The budget is whitespace units, not the model tokenizer. A neural cross-encoder is explained only. Citation IDs are checked for existence. Claims and source reliability require human review.
- M15–M17 provide labelled evaluation, local collections, query history, evidence export and independent experiments. The capstone compares the same sources and segmentation with two methods. Repeated source IDs count once. Replay checks computed results, not authorship, relevance judgments, source authenticity or competence. The journal distinguishes four areas and evidence types. Human review remains essential. No learner code is executed in the browser or sent away.

## Verification evidence

| Check | Observed result |
| --- | --- |
| Python and Node | All 17 reference and adapter test modules passed, including 192 normalisation cases, 60 span cases, 15 BM25 settings, 24 fusion cases, ten context cases and twelve evaluation cases. |
| Integrated browser journeys | Chromium and Playwright WebKit passed at 375, 390, 430, 768, 820, 1024 and 1440 CSS pixels. Both completed seven exported capstone replays. Chromium used offline emulation. WebKit navigated after its temporary origin shut down. |
| Layout and accessibility | Inspected rendered Chromium phone and desktop screenshots. Additional 375×812, 844×390 and 1180×820 checks on 14 pages passed. Corrected small navigation targets and slider label associations. Keyboard activation, reduced-motion mode and a touch search exercised. Screen reader and real hardware checks pending. |
| Privacy and integrity | No off-origin page requests observed in the default navigation smoke test. Tested text-only rendering, malformed imports, index cancellation, deletion across tabs, persistence, invalidation and backup. No secrets or personal documents in test fixtures. |
| Generation | Request and response fixtures covered invalid structures, HTTP failure, empty evidence, aborted signals and invalid IDs. A contradiction journey retained both sources. No live model, answer-quality, actual 45-second timeout or Bley execution test. |
| History | Local ancestry and offline manifests checked for all 17 boundaries. Final review included diff against main, module syntax and whitespace checks. |

### Retrieval and performance

Frozen hybrid weight 0.5, K = 3, eight tiny documents, three development and three held-out questions. Both splits gave mean precision 0.556, recall 1, hit rate 1, MRR 1 and binary NDCG 1. Each question has only one or two relevant items, so the three requested slots include misses. These illustrative results do not estimate generalisation. No tuning followed held-out evaluation. Generation is excluded.

A ten-run Node benchmark on this cloud machine used 100 synthetic documents, 178,391 JSON bytes and 1,100 passages. Full research calls ranged from 22.90 to 89.51 ms, with median about 52.6 ms. Peak process RSS was 118,132 KiB including runtime overhead. This is neither mobile latency nor isolated index memory. The library caps imports at 100,000 bytes, total JSON at 1.5 MB and notes at 100. Research allows 3,000 passages. Device capacity and quota pressure remain unmeasured.

### Release limits and manual acceptance

1. Serve on localhost or a dedicated secure static origin. Wait for cache readiness. On a physical iPhone, iPad and Windows browser, check portrait, landscape, zoom, keyboard, VoiceOver, loss of connectivity and reopening after storage pressure.
2. Predict Case 001 before playing. Try an unseen query, undo steps and test fresh attempts. Review the annotated examples with a beginner. Some assessments are self-reported. The fixed walkthroughs do not implement a general Python interpreter.
3. Import a private test collection. Export it before changing the library. Library mutations invalidate derived indexes, research history, selections and the capstone draft. Separate downloaded reports, session notes and manually copied text remain. Browser data is not encrypted and may be evicted. Use a single editing tab for drafts.
4. Check an unknown query, a distracting repeated keyword, a contradictory pair, and a source cut off by the context budget. Confirm that deletion removes derived results. Review potentially misleading high-scoring weak matches.
5. Only with a trusted, separately configured local server, confirm prompt contents, refusal, actual timeout and citation support. See [integration limits](INTEGRATION.md). The authenticated Bley installation is not directly compatible. No Bley changes were made.
6. Export an independent challenge, use `node reproduce.mjs synapse-project.json` and manually inspect code and explanations. Repeat with an unfamiliar collection.

### Screenshots and reproducibility

[Start](evidence/1440.jpg) · [Phone](evidence/390.jpg) · [Chunking](evidence/chunks1440.jpg) · [TF-IDF](evidence/tfidf390.jpg) · [Embeddings](evidence/embeddings1440.jpg) · [Pipeline](evidence/pipeline1440.jpg) · [Evaluation](evidence/evaluation1440.jpg) · [Research](evidence/research390.jpg) · [Challenge](evidence/capstone1440.jpg)

See [testing instructions](TESTING.md), [stack ledger](STACK.md), [progress](PROGRESS.md) and [privacy](PRIVACY_SPEC.md).
