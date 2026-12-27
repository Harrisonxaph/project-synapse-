# Project Synapse pull request stack

Review and merge in ascending order using merge commits. After each merge, confirm the next PR targets main and its diff contains only the next milestone before merging. Keep branches and leave automatic merging off.

| Order | Milestone | Branch | Parent | PR number | URL | Latest commit SHA | Implementation | Verification | Review findings | Outstanding issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | M0–M1 | synapse/m01-foundation | main | #1 | https://github.com/Harrisonxaph/project-synapse-/pull/1 | 36e9bf96874930c5250c2ca4af80c3c549759cb3 | Implemented | Python, Node, Chromium | Improved mobile readout | WebKit and physical devices pending |
| 02 | M2 | synapse/m02-normalisation | synapse/m01-foundation | #2 | https://github.com/Harrisonxaph/project-synapse-/pull/2 | 5ec6af2289063de880545ad64444f19e9aacdfa1 | Implemented | Python, Node, Chromium | Verified Unicode and token boundaries | WebKit and physical devices pending |
| 03 | M3 | synapse/m03-ranking | synapse/m02-normalisation | #3 | https://github.com/Harrisonxaph/project-synapse-/pull/3 | 974e88ae49e96a3a4ae7f6fe1d974df753c854cb | Implemented | Python, Node, Chromium | Fixed and tested source line playback | WebKit and physical devices pending |
| 04 | M4 | synapse/m04-library | synapse/m03-ranking | #4 | https://github.com/Harrisonxaph/project-synapse-/pull/4 | d7e987994b384206dfe3d378f7eb9f499754dc4a | Implemented | Python, Node, Chromium | Checked import atomicity and recovery | WebKit and physical devices pending |
| 05 | M5 | synapse/m05-chunking | synapse/m04-library | #5 | https://github.com/Harrisonxaph/project-synapse-/pull/5 | f889ba6ae1a9aa3af0fc4f9a886722eceb6636e0 | Implemented | Python, Node, Chromium | Verified offsets and overlap | WebKit and physical devices pending |
| 06 | M6 | synapse/m06-tfidf | synapse/m05-chunking | #6 | https://github.com/Harrisonxaph/project-synapse-/pull/6 | e3c93a4e57ce674f8c86779648c075c199487418 | Implemented | Python, Node, Chromium | Matched three scikit-learn corpora | WebKit and physical devices pending |
| 07 | M7 | synapse/m07-bm25 | synapse/m06-tfidf | #7 | https://github.com/Harrisonxaph/project-synapse-/pull/7 | 8c116d5121a00deecbfc011b55c18a4b6db79a00 | Implemented | Python, Node, Chromium | Matched 15 reference configurations | WebKit and physical devices pending |
| 08 | M8 | synapse/m08-vectors | synapse/m07-bm25 | #8 | https://github.com/Harrisonxaph/project-synapse-/pull/8 | 681cdf9cba776ec9a8adc478630f4d700ba8a70c | Implemented | Python, Node, Chromium | Verified NumPy geometry | WebKit and physical devices pending |
| 09 | M9 | synapse/m09-embeddings | synapse/m08-vectors | #9 | https://github.com/Harrisonxaph/project-synapse-/pull/9 | 7a62735dc1cf1393ca7f5ffead6c96a3768ba34c | Implemented | Python, Node, Chromium | Verified learned projections | WebKit and physical devices pending |
| 10 | M10 | synapse/m10-index | synapse/m09-embeddings | #10 | https://github.com/Harrisonxaph/project-synapse-/pull/10 | 16282660080fdb54e4afd751b278ea1bad635723 | Implemented | Python, Node, Chromium | Verified cancellation and cross-tab deletion | WebKit and physical devices pending |
| 11 | M11 | synapse/m11-hybrid | synapse/m10-index | #11 | https://github.com/Harrisonxaph/project-synapse-/pull/11 | fb9edc07509834035c8a7477e69269e4ce15e2b5 | Implemented | Python, Node, Chromium | Verified 24 fusion cases | WebKit and physical devices pending |
| 12 | M12 | synapse/m12-reranking | synapse/m11-hybrid | #12 | https://github.com/Harrisonxaph/project-synapse-/pull/12 | f8d10756b65da2381e8af985d7829bac43865112 | Implemented | Python, Node, Chromium | Tested shortlist omissions and rank changes | WebKit and physical devices pending |
| 13 | M13 | synapse/m13-context | synapse/m12-reranking | #13 | https://github.com/Harrisonxaph/project-synapse-/pull/13 | b1b71e41bfc93b121a9376aef71ff36641879c4a | Implemented | Python, Node, Chromium | Verified context budgets and provenance | WebKit and physical devices pending |
| 14 | M14 | synapse/m14-rag | synapse/m13-context | #14 | https://github.com/Harrisonxaph/project-synapse-/pull/14 | 98251efa0140b7d84ff2ef0f2ab6e0f8ceef1fb8 | Implemented | Python, Node, Chromium | Checked loopback fixtures only | WebKit and physical devices pending |
| 15 | M15 | synapse/m15-evaluation | synapse/m14-rag | #15 | https://github.com/Harrisonxaph/project-synapse-/pull/15 | 4b7c6973fb807d6af59df83eed7e199b1c32f54d | Implemented | Python, Node, Chromium | Verified metrics independently | WebKit and physical devices pending |
| 16 | M16 | synapse/m16-personal | synapse/m15-evaluation | — | — | — | Implemented | Tested | Reviewed | — |

M17 through M17 depend on their verified predecessors.
