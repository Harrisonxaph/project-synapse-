# Project Synapse pull request stack

Review and merge in ascending order using merge commits. After each merge, confirm the next PR targets main and its diff contains only the next milestone before merging. Keep branches and leave automatic merging off.

| Order | Milestone | Branch | Parent | PR number | URL | Latest commit SHA | Implementation | Verification | Review findings | Outstanding issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | M0–M1 | synapse/m01-foundation | #1 | https://github.com/Harrisonxaph/project-synapse-/pull/1 | 4facff802657a4711fd99e85289a693b5fad4da3 | Implemented | Python, Node, Chromium | Improved mobile readout | WebKit and physical devices pending |
| 02 | M2 | synapse/m02-normalisation | #2 | https://github.com/Harrisonxaph/project-synapse-/pull/2 | 21ded1a617926fcacd1a44a3cb669b809ba5de62 | Implemented | Python, Node, Chromium | Verified Unicode and token boundaries | WebKit and physical devices pending |
| 03 | M3 | synapse/m03-ranking | #3 | https://github.com/Harrisonxaph/project-synapse-/pull/3 | 0c57450202da050b5c6042581500476e7cfb0844 | Implemented | Python, Node, Chromium | Fixed and tested source line playback | WebKit and physical devices pending |

| 04 | M4 | synapse/m04-library | synapse/m03-ranking | — | — | — | In development | Pending | Pending | — |
M5 through M17 each depend on the verified tip of the preceding milestone. Branch suffixes await the roadmap.
