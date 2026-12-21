# Judge walkthrough / 04

**Break the simulation. Not the organization.**

| Scene | Action | Evidence to show |
| --- | --- | --- |
| 0–12 s | Open Mission Control | Synthetic source and graph summary |
| 12–27 s | Select Payment API in Digital Twin | Five downstream components, three-hop depth |
| 27–42 s | Open BlackSwan Lab | 28 single/paired scenarios for seven nodes |
| 42–65 s | Simulation Studio | Compare baseline, disrupted and recovered distributions |
| 65–80 s | Optimizer and Axiom | Effort, constraints, rejection evidence and feasible plan if available |
| 80–90 s | Decision history | Saved evidence and explicit approval boundary |

Suggested rehearsal: PAY-101, eight-day disruption, 15-day deadline, ten effort points, 90% modeled on-time threshold. Confirm results in the actual UI before recording; this is an illustrative configuration, not a verified screen capture. A synthetic decision cannot execute a Jira write. For a separate live demonstration, use an authorized test project with known blocking links and a valid issue type ID. Verify Rovo and the full write path before presenting them as working demonstrations.

The documentation GIFs illustrate algorithms, not actual UI recordings. See the [actual product screenshot gallery](../README.md#product-screenshots) and the [production edition on YouTube](https://youtu.be/9xYdDPa3ROs) (4:56; [original recording on Drive](https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drivesdk)).

## Production v2.1.0 follow-up

For a live smoke test, load an authorized Jira project with blocking links and populated remaining-time estimates. Run Simulation Studio, check the reported estimate/fallback coverage, compare Chronos timelines, and verify a recovery proposal in Axiom. Save a new decision if needed: legacy strict decisions require recomputation under the v2 precision model. The main walkthrough was recorded before the latest verification update; the production edition includes an updated closing note. The current source passes 77 regression tests and 28 overlapping independent verification checks. Independent live verification of the upgraded behavior remains pending.
