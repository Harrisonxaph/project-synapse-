# Project Synapse pull request stack

Review and merge in ascending order using merge commits. After each merge, confirm the next PR targets main and its diff contains only the next milestone before merging. Keep branches and leave automatic merging off.

| Order | Milestone | Branch | Parent | PR number | URL | Latest commit SHA | Implementation | Verification | Review findings | Outstanding issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | M0–M1 | synapse/m01-foundation | main | — | — | 9c787539e28b9fc70bfd60670b7e30084a8c1335 | Implemented | Python, Node, Chromium | Improved mobile readout | Physical device checks pending |
| 02 | M2 | synapse/m02-normalisation | synapse/m01-foundation | — | — | — | Planned | Pending | Pending | Awaiting verified M0–M1 |
| 03 | M3 | synapse/m03-ranking | synapse/m02-normalisation | — | — | — | Planned | Pending | Pending | Awaiting verified M2 |

M4 through M17 each depend on the verified tip of the preceding milestone. Branch suffixes await the roadmap.
