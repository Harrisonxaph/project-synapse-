# Project Synapse pull request stack

Review and merge in ascending order using merge commits. After each merge, confirm the next PR targets main and its diff contains only the next milestone before merging. Keep branches and leave automatic merging off.

| Order | Milestone | Branch | Parent | PR number | URL | Latest commit SHA | Implementation | Verification | Review findings | Outstanding issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | M0–M1 | synapse/m01-foundation | main | #1 | https://github.com/Harrisonxaph/project-synapse-/pull/1 | 36e9bf96874930c5250c2ca4af80c3c549759cb3 | Implemented | Python, Node, Chromium | Improved mobile readout | WebKit and physical devices pending |
| 02 | M2 | synapse/m02-normalisation | synapse/m01-foundation | #2 | https://github.com/Harrisonxaph/project-synapse-/pull/2 | 21ded1a617926fcacd1a44a3cb669b809ba5de62 | Implemented | Python, Node, Chromium | Verified Unicode and token boundaries | WebKit and physical devices pending |
| 03 | M3 | synapse/m03-ranking | synapse/m02-normalisation | — | — | — | Planned | Pending | Pending | Awaiting verified M2 |

M4 through M17 each depend on the verified tip of the preceding milestone. Branch suffixes await the roadmap.
