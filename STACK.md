# Project Synapse pull request stack

Review and merge in ascending order using merge commits. After each merge, confirm the next PR targets main and its diff contains only the next milestone before merging. Keep branches and leave automatic merging off.

| Order | Milestone | Branch | Parent | PR number | URL | Latest commit SHA | Implementation | Verification | Review findings | Outstanding issues |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | M0–M1 | synapse/m01-foundation | main | #1 | https://github.com/Harrisonxaph/project-synapse-/pull/1 | 4facff802657a4711fd99e85289a693b5fad4da3 | Implemented | Python, Node, Chromium | Improved mobile readout | WebKit and physical devices pending |
| 02 | M2 | synapse/m02-normalisation | synapse/m01-foundation | — | — | — | Planned | Pending | Pending | Awaiting verified M0–M1 |
| 03 | M3 | synapse/m03-ranking | synapse/m02-normalisation | — | — | — | Planned | Pending | Pending | Awaiting verified M2 |

M4 through M17 each depend on the verified tip of the preceding milestone. Branch suffixes await the roadmap.
