# Project Synapse pull request stack

Review and merge in ascending order using merge commits. After each merge, confirm the next PR targets main and its diff contains only the next milestone before merging. Keep branches and leave automatic merging off.

| Order | Milestone | Branch | Parent | PR number | URL | Latest commit SHA | Implementation | Verification | Review findings | Outstanding issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | M0–M1 | synapse/m01-foundation | main | #1 | https://github.com/Harrisonxaph/project-synapse-/pull/1 | 360908ecf35007f58fbe540f48a44ae4bd95d8e7 | Implemented | Python, Node, Chromium | Improved mobile readout | WebKit and physical devices pending |
| 02 | M2 | synapse/m02-normalisation | synapse/m01-foundation | #2 | https://github.com/Harrisonxaph/project-synapse-/pull/2 | 465e9ab0d00d5376f89d0e6a2484b402e470f738 | Implemented | Python, Node, Chromium | Verified Unicode and token boundaries | WebKit and physical devices pending |
| 03 | M3 | synapse/m03-ranking | synapse/m02-normalisation | #3 | https://github.com/Harrisonxaph/project-synapse-/pull/3 | 647d5c15502a2c971498ab9ce4ca35137cab4556 | Implemented | Python, Node, Chromium | Fixed and tested source line playback | WebKit and physical devices pending |
| 04 | M4 | synapse/m04-library | synapse/m03-ranking | #4 | https://github.com/Harrisonxaph/project-synapse-/pull/4 | 7b3d1f6555147774bdf29d12b3edaebf87a306a1 | Implemented | Python, Node, Chromium | Checked import atomicity and recovery | WebKit and physical devices pending |
| 05 | M5 | synapse/m05-chunking | synapse/m04-library | #5 | https://github.com/Harrisonxaph/project-synapse-/pull/5 | 82d0eb807ad694b273adbfde392cda85dae734a3 | Implemented | Python, Node, Chromium | Verified offsets and overlap | WebKit and physical devices pending |
| 06 | M6 | synapse/m06-tfidf | synapse/m05-chunking | #6 | https://github.com/Harrisonxaph/project-synapse-/pull/6 | 050ca085c248526c51741a621c4bf5e2101197ed | Implemented | Python, Node, Chromium | Matched three scikit-learn corpora | WebKit and physical devices pending |
| 07 | M7 | synapse/m07-bm25 | synapse/m06-tfidf | #7 | https://github.com/Harrisonxaph/project-synapse-/pull/7 | 3dece0ca50587656b937cd3c934ddea2f41ba91c | Implemented | Python, Node, Chromium | Matched 15 reference configurations | WebKit and physical devices pending |
| 08 | M8 | synapse/m08-vectors | synapse/m07-bm25 | #8 | https://github.com/Harrisonxaph/project-synapse-/pull/8 | 599b66c6642d23c5766de512be0a7ff332f543db | Implemented | Python, Node, Chromium | Verified NumPy geometry | WebKit and physical devices pending |
| 09 | M9 | synapse/m09-embeddings | synapse/m08-vectors | #9 | https://github.com/Harrisonxaph/project-synapse-/pull/9 | a4c55558b756b152b35a71ea6eae183c80bd158e | Implemented | Python, Node, Chromium | Verified learned projections | WebKit and physical devices pending |
| 10 | M10 | synapse/m10-index | synapse/m09-embeddings | #10 | https://github.com/Harrisonxaph/project-synapse-/pull/10 | 542fbf7d935060a2709e8524565e1561c8e03304 | Implemented | Python, Node, Chromium | Verified cancellation and cross-tab deletion | WebKit and physical devices pending |
| 11 | M11 | synapse/m11-hybrid | synapse/m10-index | #11 | https://github.com/Harrisonxaph/project-synapse-/pull/11 | badc22ddd249954ee76322f129eb20eb9fe08e8d | Implemented | Python, Node, Chromium | Verified 24 fusion cases | WebKit and physical devices pending |
| 12 | M12 | synapse/m12-reranking | synapse/m11-hybrid | #12 | https://github.com/Harrisonxaph/project-synapse-/pull/12 | 0e76546a483467b28668438e7dce9ec0af4f1c9f | Implemented | Python, Node, Chromium | Tested shortlist omissions and rank changes | WebKit and physical devices pending |
| 13 | M13 | synapse/m13-context | synapse/m12-reranking | #13 | https://github.com/Harrisonxaph/project-synapse-/pull/13 | 59f451a768766b783bc3e6892ac38d2a53c5dd72 | Implemented | Python, Node, Chromium | Verified context budgets and provenance | WebKit and physical devices pending |
| 14 | M14 | synapse/m14-rag | synapse/m13-context | #14 | https://github.com/Harrisonxaph/project-synapse-/pull/14 | 98251efa0140b7d84ff2ef0f2ab6e0f8ceef1fb8 | Implemented | Python, Node, Chromium | Checked loopback fixtures only | WebKit and physical devices pending |

M15 through M17 depend on their verified predecessors.
