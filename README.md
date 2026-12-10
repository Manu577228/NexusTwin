<p align="center"><img src="docs/assets/dossier/hero.svg" width="100%" alt="NexusTwin — Organizational Resilience Intelligence. Break the simulation. Not the organization."></p>

<p align="center"><b>A digital twin for understanding dependencies, exploring disruptions and evaluating recovery before acting.</b></p>
<p align="center">Created by <a href="https://github.com/Manu577228"><b>Manu Bharadwaj</b></a> · Atlassian Forge · Codegeist 2026</p>
<p align="center"><a href="docs/DEMO.md">Judge walkthrough</a> · <a href="docs/ARCHITECTURE.md">Architecture</a> · <a href="docs/ALGORITHMS.md">Algorithms</a> · <a href="docs/INSTALLATION.md">Installation</a> · <a href="docs/TESTING.md">Evidence</a></p>

<p align="center"><a href="https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drive_link"><img src="./product-demo.svg" width="100%" alt="Watch NexusTwin Product Demo — 4K video on Google Drive"></a></p>

<p align="center"><a href="docs/TESTING.md"><img src="docs/assets/dossier/release-v2.1.0.svg" width="100%" alt="Production v2.1.0 — 9 December 2026. 77/77 tests passed, zero reported npm vulnerabilities, zero Forge lint issues, Runs on Atlassian eligible. Demo recording reflects the earlier 69-test checkpoint."></a></p>
<p align="center"><sub><a href="https://github.com/Manu577228/NexusTwin/actions/runs/48326533201">Passing CI</a> · <a href="https://nexustwin-alpha.vercel.app/#evidence">Live release evidence</a> · <a href="docs/TESTING.md">Verification record</a></sub></p>

<p align="center"><sub><b>CONTENTS</b> &nbsp;01 <a href="#the-thesis">Thesis</a> · 02 <a href="#technology-stack">Stack</a> · 03 <a href="#installation">Install</a> · 04 <a href="#experience-in-90-seconds">90 seconds</a> · <a href="#product-screenshots">Screenshots</a> · 05 <a href="#the-intelligence-loop">Loop</a> · 06 <a href="#algorithmic-engineering">Algorithms</a> · 07 <a href="#system-architecture">Architecture</a> · 08 <a href="#atlassian-rovo">Rovo</a> · 09 <a href="#security-and-evidence">Evidence</a> · 10 <a href="#repository-map">Map</a> · 11 <a href="#limitations-and-credits">Limits</a></sub></p>

<p align="center"><img src="docs/assets/dossier/sec-01.svg" width="100%" alt="Chapter 1: The thesis"></p>

## The thesis

A work item rarely fails in isolation. Its dependents may lose time, a release may slip, and an apparently local decision can become an organizational problem. NexusTwin represents Jira blocking relationships as a directed graph, evaluates modeled disruptions, and presents recovery options with explicit constraints and evidence.

| 01 Observe | 02 Disrupt | 03 Simulate | 04 Verify | 05 Approve |
| --- | --- | --- | --- | --- |
| Project graph | Single and paired failures | Seeded alternate timelines | Budget and deadline checks | Explicit human confirmation |

> **Production release v2.1.0 — 9 December 2026.** 77/77 unit tests passed, zero vulnerabilities reported by npm in the root and active frontend, TypeScript/Vite build passed, and Forge lint reported no issues. The owner's Forge CLI confirmed successful production deployment and eligibility for Runs on Atlassian. [Source checkpoint](https://github.com/Manu577228/NexusTwin/commit/5b8697d854a5108d5b6b326cac44ae346c396feb) · [Passing CI](https://github.com/Manu577228/NexusTwin/actions/runs/48326533201) · [Verification record](docs/TESTING.md). Independent tenant acceptance remains pending.

**New in v2.1.0:** Live Jira remaining estimates now inform simulation when available, with explicit fallback coverage; seeded experiments are stable across equivalent graph insertion orders; Axiom uses unrounded worst-case bounds; saved decisions retain model version and replay inputs.

<p align="center"><img src="docs/assets/dossier/sec-02.svg" width="100%" alt="Chapter 2: Technology stack"></p>

## Technology stack

| Layer | Implementation |
| --- | --- |
| Runtime | Atlassian Forge, Node.js 24, ARM64 |
| UI | React 18.3.1, TypeScript 5.9.3, Vite 8.4.1 |
| Graph | React Flow 13.0.3, ELK 0.12.x |
| Visualization | Recharts 3.11.3, Lucide |
| Integration | Forge API 8.5.1, Bridge 7.4.0, Resolver 2.0.2 |
| Persistence | Forge KVS 2.1.x |
| Intelligence | JavaScript graph, simulation, optimization and verification engines |
| AI | Native Rovo agent and read-only analysis action |
| Testing | Node test runner; GitHub Actions; TypeScript/Vite build; Forge lint |

<p align="center"><img src="docs/assets/dossier/sec-03.svg" width="100%" alt="Chapter 3: Installation"></p>

## Installation

**[Install NexusTwin for Jira](https://developer.atlassian.com/console/install/7a001f6e-5911-433e-899d-6a46c3e4293a?signature=AYABeF7vuN5bEKub%2Fo1gAES5Ej4AAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucB5tAoKXR7lS1BaLU7NxWs4gAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDEis4bfirsdO5u07yQIBEIA7FPMUbDA9qXdPtGJAfQjgIJSEHy%2BpYg2s4FWEvpSPpFeLc0K8yojX5zZWp6hatShJMaDgNTEhF08ic1gAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgGe8Mm1vDb%2BI6RqKMF5ZjQnAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQM8Z%2BU%2FBemQ6dxSTxLAgEQgDtQ7miCYY%2BB5W6aQfO%2BWhs5FUcL3tNwSPXYoNZCx2IulIZGKlIY78vDhQ3rLmWApMR0Sp6mJ2yhY1BOMwAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEATKslLA5BihAmZeKanS8WcYAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAxyg4UEYC3umQfQSmECARCAO1MMBT%2BDjSGv9V%2F2uFom8H%2BXhWmcBimQchiNIwWWqWkDvfIWbvnwYfFfLBqsPdQBZfGh2n46QWc8Bn8pAgAAAAAMAAAQAAAAAAAAAAAAAAAAACLSBnFB7X41OKRUM%2B%2B0z3f%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKfT05S9RQDwJr5VAH2CVao7kTJy5IFF821eYO5dX9xSnY%2BhGYlugm%2FMEmJLRzHNSfK%2B4NLVPyYqzifaCA71HXaTMk%3D&product=jira)** — production distribution link (site administrator authorization required).

[Privacy policy](https://nexustwin-legal-manu-bharadwajs-projects.vercel.app/privacy.html) · [Terms of service](https://nexustwin-legal-manu-bharadwajs-projects.vercel.app/terms.html)

Production v2.1.0 was deployed on 9 December 2026, as confirmed by the owner's Forge CLI. The release adds no new scopes or dependencies. Independent installation has not yet been verified. Start with `DEMO` or an authorized Jira project key.

<details>
<summary><b>Developer setup</b></summary>

Use an authorized Atlassian development site and a compatible Forge CLI. See [the complete guide](docs/INSTALLATION.md).

```sh
git clone https://github.com/Manu577228/NexusTwin.git
cd NexusTwin
git checkout main
npm ci
cd static/mission-control
npm ci --include=dev
npm run build
cd ../..
npm test
forge lint
forge deploy
forge install
```

The existing app registration belongs to its owner. Other developers need authorized access or their own Forge registration. No secrets belong in source control.

</details>

<p align="center"><img src="docs/assets/dossier/sec-04.svg" width="100%" alt="Chapter 4: Experience in 90 seconds"></p>

## Experience in 90 seconds

1. Open NexusTwin in Jira and start with synthetic **AtlasPay**: seven components, nine dependencies.
2. Select **Payment API** and inspect five downstream components.
3. Explore **BlackSwan**, then simulate a delay and evaluate recovery effort against a deadline.
4. Review rejected candidates and save a feasible decision.

Use live Jira only with an authorized project; synthetic decisions cannot create live recovery tasks. → [Detailed demo script](docs/DEMO.md)

## Product screenshots

The following frames are extracted from the recorded NexusTwin product demonstration inside Jira. They show the actual interface, not conceptual mockups. Captions and chapter labels are retained from the recording. Select any image to open the full-size screenshot.

<table>
  <tr>
    <td width="50%" align="center"><a href="docs/assets/screenshots/01-mission-control.jpg"><img src="docs/assets/screenshots/01-mission-control.jpg" alt="Mission Control: Editorial dashboard and resilience workflow" width="100%"></a><br><b>Mission Control</b> · 22s<br><sub>Editorial dashboard and resilience workflow</sub></td>
    <td width="50%" align="center"><a href="docs/assets/screenshots/02-digital-twin.jpg"><img src="docs/assets/screenshots/02-digital-twin.jpg" alt="Digital Twin: Directed dependencies and organizational topology" width="100%"></a><br><b>Digital Twin</b> · 44s<br><sub>Directed dependencies and organizational topology</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="docs/assets/screenshots/03-risk-intelligence.jpg"><img src="docs/assets/screenshots/03-risk-intelligence.jpg" alt="Risk Intelligence: Structural risk and downstream exposure" width="100%"></a><br><b>Risk Intelligence</b> · 1:04<br><sub>Structural risk and downstream exposure</sub></td>
    <td width="50%" align="center"><a href="docs/assets/screenshots/04-blackswan.jpg"><img src="docs/assets/screenshots/04-blackswan.jpg" alt="BlackSwan Lab: Ranked single and paired disruption scenarios" width="100%"></a><br><b>BlackSwan Lab</b> · 1:13<br><sub>Ranked single and paired disruption scenarios</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="docs/assets/screenshots/05-simulation-studio.jpg"><img src="docs/assets/screenshots/05-simulation-studio.jpg" alt="Simulation Studio: Seeded simulation and experiment constraints" width="100%"></a><br><b>Simulation Studio</b> · 1:26<br><sub>Seeded simulation and experiment constraints</sub></td>
    <td width="50%" align="center"><a href="docs/assets/screenshots/06-chronos.jpg"><img src="docs/assets/screenshots/06-chronos.jpg" alt="Chronos: Baseline, disrupted and recovered timelines" width="100%"></a><br><b>Chronos</b> · 1:37<br><sub>Baseline, disrupted and recovered timelines</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="docs/assets/screenshots/07-recovery-optimizer.jpg"><img src="docs/assets/screenshots/07-recovery-optimizer.jpg" alt="Recovery Optimizer: Bounded search and infeasible strategy evidence" width="100%"></a><br><b>Recovery Optimizer</b> · 1:53<br><sub>Bounded search and infeasible strategy evidence</sub></td>
    <td width="50%" align="center"><a href="docs/assets/screenshots/08-axiom-verification.jpg"><img src="docs/assets/screenshots/08-axiom-verification.jpg" alt="Axiom Verification: Candidate constraint violations" width="100%"></a><br><b>Axiom Verification</b> · 2:04<br><sub>Candidate constraint violations</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="docs/assets/screenshots/09-contract-intelligence.jpg"><img src="docs/assets/screenshots/09-contract-intelligence.jpg" alt="Contract Intelligence: OpenAPI comparison and compatibility assessment" width="100%"></a><br><b>Contract Intelligence</b> · 2:22<br><sub>OpenAPI comparison and compatibility assessment</sub></td>
    <td width="50%" align="center"><a href="docs/assets/screenshots/10-rovo-agent.jpg"><img src="docs/assets/screenshots/10-rovo-agent.jpg" alt="Native Rovo: NexusTwin Intelligence inside Jira" width="100%"></a><br><b>Native Rovo</b> · 2:38<br><sub>NexusTwin Intelligence inside Jira</sub></td>
  </tr>
  <tr>
    <td width="50%" align="center"><a href="docs/assets/screenshots/11-execution-center.jpg"><img src="docs/assets/screenshots/11-execution-center.jpg" alt="Execution Center: Saved proposals and explicit approval boundary" width="100%"></a><br><b>Execution Center</b> · 2:57<br><sub>Saved proposals and explicit approval boundary</sub></td>
    <td width="50%" align="center"><a href="docs/assets/screenshots/12-live-jira.jpg"><img src="docs/assets/screenshots/12-live-jira.jpg" alt="Live Jira integration: FAC example: 100 loaded items, 5,050 modeled scenarios" width="100%"></a><br><b>Live Jira integration</b> · 3:24<br><sub>FAC example: 100 loaded items, 5,050 modeled scenarios</sub></td>
  </tr>
</table>

[Watch the full recorded walkthrough on Google Drive](https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drive_link) · [Short YouTube demo](https://youtu.be/9xYdDPa3ROs?si=dSLe-BuClKYFp0L0)

The recording includes synthetic experiments and a live Jira read from before the v2.1.0 model upgrade. The screenshot gallery documents that earlier interface; it does not show the newly added duration-coverage line or certify independent installation, forecast accuracy or successful live recovery-task execution.

<p align="center"><img src="docs/assets/dossier/sec-05.svg" width="100%" alt="Chapter 5: The intelligence loop"></p>

## The intelligence loop

![Animated breadth-first propagation from PAY-101 through five downstream components](docs/assets/dossier/cascade.gif)

*Illustrated execution trace, not a screen recording.*

![Static AtlasPay dependency graph, red edges show the affected path and gray edges represent the unaffected gateway](docs/assets/dossier/cascade.svg)

The arrows point from prerequisite to dependent. Red means modeled reachability, not a prediction that an actual failure has occurred.

<p align="center"><img src="docs/assets/dossier/sec-06.svg" width="100%" alt="Chapter 6: Algorithmic engineering"></p>

## Algorithmic engineering

| Fig. | Animation | Illustrates |
| --- | --- | --- |
| 6.1 | ![Kahn topological ordering](docs/assets/dossier/topology.gif) | Kahn topological ordering |
| 6.2 | ![Seeded Monte Carlo dependency scheduling](docs/assets/dossier/simulation.gif) | Seeded Monte Carlo dependency scheduling |
| 6.3 | ![Bounded recovery enumeration](docs/assets/dossier/optimization.gif) | Bounded recovery enumeration |
| 6.4 | ![OpenAPI contract comparison](docs/assets/dossier/contracts.gif) | OpenAPI contract comparison |

*All animations are illustrated execution traces, not screen recordings.*

| Engine | Method | Source |
| --- | --- | --- |
| `NexusGraph` / `NexusCascade` | BFS, adjacency sets, Kahn ordering | [graph](src/core/graph/NexusGraph.js) · [cascade](src/core/cascade/NexusCascade.js) |
| `BlackSwan` | Enumerate singles and pairs | [source](src/core/scenarios/BlackSwan.js) |
| `NexusRisk` | Weighted structural reach | [source](src/core/risk/NexusRisk.js) |
| `NexusSim` / `Chronos` | Seeded DAG scheduling, stable per-component draws, shared Jira duration inputs | [simulation](src/core/simulation/NexusSim.js) · [comparison](src/core/simulation/Chronos.js) |
| `NexusOptimize` | Exhaustive three-level bounded search | [source](src/core/optimization/NexusOptimize.js) |
| `Axiom` | Constraint filtering, full-precision worst-case bounds and violation evidence | [source](src/core/verification/Axiom.js) |
| `DurationModel` | Jira remaining estimates converted at 8 work hours/day; 3-day fallback with coverage reporting | [source](src/core/simulation/DurationModel.js) |
| `NexusState` | Canonical snapshot fingerprint | [source](src/core/state/NexusState.js) |
| `SpecSync` | Selected OpenAPI drift rules | [source](src/core/contracts/SpecSync.js) |

<details>
<summary><b>Mathematical detail and complexity</b></summary>

Read [the algorithm notes](docs/ALGORITHMS.md) for equations, complexity, assumptions and reproduction. Verification refers to encoded model constraints, not formal verification of real-world outcomes.

</details>

<p align="center"><img src="docs/assets/dossier/sec-07.svg" width="100%" alt="Chapter 7: System architecture"></p>

## System architecture

![Jira ingestion, twin, simulation, verification and human approval](docs/assets/dossier/architecture.gif)

*Illustrated execution trace, not a screen recording.* → [Architecture and trust boundaries](docs/ARCHITECTURE.md)

<p align="center"><img src="docs/assets/dossier/sec-08.svg" width="100%" alt="Chapter 8: Atlassian Rovo"></p>

## Atlassian Rovo

NexusTwin Intelligence is registered as a native Rovo agent. Its analysis action reads graph context and returns calculated structural risk and scenario evidence. It must distinguish `DEMO` from live project data, disclose incomplete coverage and never approve or execute recovery. The owner confirmed native Rovo operation in the development demo site; independent production acceptance remains unverified.

<p align="center"><img src="docs/assets/dossier/sec-09.svg" width="100%" alt="Chapter 9: Security and evidence"></p>

## Security and evidence

| Check | Recorded result | Basis |
| --- | --- | --- |
| Unit suite | 77 passed, 0 failed (9 December 2026) | Owner's local test output |
| GitHub Actions | Unit suite and frontend build passed | [CI run](https://github.com/Manu577228/NexusTwin/actions/runs/48326533201) |
| Root npm audit | 0 vulnerabilities reported during npm ci | Owner's local output |
| Active frontend npm audit | 0 vulnerabilities reported during npm ci | Owner's local output |
| TypeScript / Vite | Production build passed | CI and local output |
| Forge lint | No issues | Owner's Forge CLI |
| Live Jira read and simulation | FAC (100 loaded items, 5,050 scenarios); NEXUS (4 items, 2 blocking links, 10 scenarios, 100% maximum reach) | Owner confirmed |
| Decision persistence | Saved live simulation decision | Owner confirmed |
| Production deployment | v2.1.0 · 9 December 2026 | Owner's Forge CLI |
| Runs on Atlassian | Production v2.1.0 eligible | Owner's Forge CLI |
| Live Jira writes / external install | Not independently verified | Unverified |

[Security model](docs/SECURITY.md) · [Testing and reproduction](docs/TESTING.md)

<p align="center"><img src="docs/assets/dossier/sec-10.svg" width="100%" alt="Chapter 10: Repository map"></p>

## Repository map

| Location | Responsibility |
| --- | --- |
| [`src/core`](src/core/) | Pure intelligence engines |
| [`src/integrations`](src/integrations/) | Jira and Rovo adapters |
| [`src/resolvers`](src/resolvers/) | Forge invocation boundaries |
| [`src/storage`](src/storage/) | Decision persistence |
| [`static/mission-control`](static/mission-control/) | Active Custom UI |
| [`tests/unit`](tests/unit/) | Unit regression evidence |
| [`docs`](docs/) | Technical dossier and visual assets |

The legacy `static/hello-world` directory is not the active manifest resource and is excluded from the active frontend audit claim.

<p align="center"><img src="docs/assets/dossier/sec-11.svg" width="100%" alt="Chapter 11: Limitations and credits"></p>

## Limitations and credits

<img src="docs/assets/dossier/note.svg" width="100%" alt="A verified decision is only as strong as the assumptions it was tested against.">

This production-deployed hackathon application uses bounded graph coverage, available Jira remaining estimates with an illustrative fallback, illustrative costs and uncalibrated duration uncertainty. No real failure probabilities, guaranteed delivery dates or autonomous remediation are claimed. See [limitations](docs/LIMITATIONS.md). All animations are schematic; they are not screenshots of the deployed app. The cover figure is an illustrative topology, not AtlasPay data.

---

<p align="center"><i>Designed and built by Manu Bharadwaj.</i><br><b>Break the simulation. Not the organization.</b></p>
