<a id="top"></a>

<p align="center"><img src="docs/assets/dossier/hero.svg" width="100%" alt="NexusTwin — Organizational Resilience Intelligence. Break the simulation. Not the organization."></p>

<h1 align="center">NexusTwin</h1>
<p align="center"><strong>A digital twin for your Jira dependencies.</strong><br>Understand the blast radius. Rehearse the disruption. Verify the recovery. Then decide.</p>

<p align="center">
  <img alt="Codegeist 2026" src="https://img.shields.io/badge/Codegeist-2026-172B4D?style=for-the-badge">
  <img alt="Atlassian Forge" src="https://img.shields.io/badge/Atlassian-Forge-0052CC?style=for-the-badge&logo=atlassian&logoColor=white">
  <img alt="Production v2.1.0" src="https://img.shields.io/badge/Production-v2.1.0-0052CC?style=for-the-badge">
  <a href="docs/TESTING.md"><img alt="77 tests passed at release checkpoint" src="https://img.shields.io/badge/Tests-77%2F77_passing-2EA44F?style=for-the-badge"></a>
  <img alt="Native Rovo agent" src="https://img.shields.io/badge/Native-Rovo_agent-6554C0?style=for-the-badge">
</p>

**NexusTwin helps engineering leads, delivery managers and software teams make better release decisions before dependencies become blockers.** It reads Jira blocking relationships into a directed graph, models the downstream impact of disruptions, compares recovery plans against explicit deadlines and effort budgets, and lets a human decide whether to act.

Built for **Atlassian Codegeist 2026** on Forge, integrating Jira, Forge KVS and a native read-only Rovo agent. Designed and engineered by [Manu Bharadwaj](https://github.com/Manu577228).

**Category fit:** Apps for Software Teams · **Bonus-prize technology (Best Agents):** native Rovo agent (`rovo:agent`).

<a id="table-of-contents"></a>

<p align="center">
  <a href="#judge-fast-lane"><b>Try it</b></a> ·
  <a href="#product-screenshots">Screenshots</a> ·
  <a href="#why-nexustwin-is-different">Innovation</a> ·
  <a href="#system-architecture">Architecture</a> ·
  <a href="#atlassian-rovo">Rovo</a> ·
  <a href="#security-and-evidence">Verified evidence</a> ·
  <a href="#limitations-and-credits">Limitations</a>
</p>

---

<a id="judge-fast-lane"></a>
<a id="installation"></a>

## <img src="docs/assets/readme-icons/solid/rocket.svg" width="24" height="24" align="absmiddle" alt=""> Judge fast lane

<p align="center">
  <a href="https://developer.atlassian.com/console/install/872c63f2-0458-4b6b-b7af-aa816625ca56?signature=AYABeHHx4Ax5Yd3B6imx6qQsVrUAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBUifv8zIur2Y%2Fmjvu5v1XigAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDPcM3tA%2FJTOQrckbWgIBEIA7ld1GpZ3cFkn8hRHlRUKvmtU3q8j2MDq7V4eXToewdH16jHvtNupXiOnJMDgqdrWh8QBo51v8HospHoQAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgFPK2tNg3Lb0WUXqPnLnCGsAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMmAVIHR76OSUNalmgAgEQgDveigmyT2RlS4Uu4W2S9IQg03nCWVNrARPaeXDFlpcrXi1DRYCZY4JjNaHiP2rMqslV2Fa09ABlS%2FIKlQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEASHcjNsXoIEfexC9aHqlpIMAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyCdNmvFPwWShbpPPACARCAO3C5cbwDwD8NSc32wSYvk%2FH130Y3%2FDvnUgMWsczqXa%2BQavgQi0lKvwx4Q0pui3GQpVV%2BGoboKw%2FNEeCeAgAAAAAMAAAQAAAAAAAAAAAAAAAAADInrjWfTmLp4OqfYXH1z2%2F%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADK5JZSccSqlopoLOTEtiU6Do3ovo%2B8eD7Wqka%2BiSZ64HjlbvNTWrhuFl9mrYf98XLtbzqifIkh3VKfEuNbb1YI7sY0%3D&product=jira"><img src="https://img.shields.io/badge/Install_NexusTwin_for_Jira-Production_v2.1.0-0052CC?style=for-the-badge&logo=jira&logoColor=white" alt="Install NexusTwin for Jira"></a>
  <a href="https://youtu.be/9xYdDPa3ROs"><img src="https://img.shields.io/badge/Watch_YouTube_Demo-4%3A56-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="Watch the 4 minute 56 second YouTube demo"></a>
</p>

| Start here | What to expect |
| --- | --- |
| **Install the app** using the production distribution link above | Select your Jira site as a **site administrator**, review permissions, install, then open **Apps → NexusTwin**. |
| **Try the synthetic scenario** (`DEMO`) | A ready-to-explore AtlasPay dependency graph; no live Jira project data needed. Follow the [90-second walkthrough](#experience-in-90-seconds). |
| **Try your own Jira project** | In Integrations, enter an authorized project key (not an API token) with blocking links; inspect live graph coverage and run the same engines. |
| **Watch the [4:56 YouTube demo](https://youtu.be/9xYdDPa3ROs)** | Full product journey inside Jira, including a live project read. [Original 4K recording](https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drive_link) also available. |
| **Inspect the evidence** | [Release verification](#security-and-evidence), [passing CI](https://github.com/Manu577228/NexusTwin/actions/runs/48326533201), [source](src/core/). |

**Access notes:** the installation link is for the separate, unlicensed judge evaluation app. The developer verified the distribution-link installation and Jira app access on 13 December 2026 (IST) using iPhone Safari; independent third-party tenant acceptance remains pending. Synthetic decisions cannot create live recovery tasks.

[Detailed installation and developer setup](docs/INSTALLATION.md) · [Privacy policy](https://nexustwin-legal-manu-bharadwajs-projects.vercel.app/privacy.html) · [Terms of service](https://nexustwin-legal-manu-bharadwajs-projects.vercel.app/terms.html)

<a id="experience-in-90-seconds"></a>
<a id="step-by-step-guide"></a>

### Experience in 90 seconds

Use the built-in fictional **AtlasPay** project (`DEMO`): seven components and nine directed dependencies.

| Time | Action | Evidence to inspect |
| :---: | --- | --- |
| 0–12s | Open Mission Control | Synthetic source and graph summary |
| 12–27s | Select **Payment API** in Digital Twin | Five downstream components, three-hop depth |
| 27–42s | Open BlackSwan Lab | 28 single and paired scenarios for seven nodes |
| 42–65s | Run Simulation Studio and open Chronos | Baseline, disrupted and recovered distributions |
| 65–80s | Explore Recovery Optimizer and Axiom | Feasible candidates, rejected alternatives and exact constraint violations |
| 80–90s | Open decision history | Saved evidence and explicit human approval boundary |

Suggested experiment: disrupt `PAY-101` by eight days, use a 15-day deadline, ten effort points and a 90% modeled on-time threshold. Results depend on the inputs and model version.

For a deeper check, use **Risk Intelligence** to inspect weighted structural exposure, **Contract Intelligence** to compare two OpenAPI specifications, and the [native Rovo agent](#atlassian-rovo) to query computed findings. The same workflows are available for authorized live Jira data where applicable.

[Detailed judge walkthrough](docs/DEMO.md) · [Quickstart](docs/QUICKSTART.md)

---

<a id="the-thesis"></a>
<a id="why-nexustwin-is-different"></a>
<a id="the-intelligence-loop"></a>

## <img src="docs/assets/readme-icons/solid/compass.svg" width="24" height="24" align="absmiddle" alt=""> The problem and innovation

A delayed API, review or deployment can block several downstream teams. Jira already records which work blocks other work; a status report alone cannot show how a particular disruption might propagate, which mitigations fit a deadline, or whether those mitigations exceed the available effort.

NexusTwin makes those decisions **before** a team commits to a recovery plan, using one connected workflow:

| Observe | Disrupt | Simulate | Verify | Approve |
| --- | --- | --- | --- | --- |
| Read the project graph | Explore single and paired failures | Compare reproducible alternate timelines | Check deadline, effort and modeled on-time constraints | Save evidence; a human decides |

![AtlasPay dependency cascade; red edges indicate modeled downstream reach, not a predicted failure](docs/assets/dossier/cascade.svg)

*Illustrated propagation trace.* Edges point from prerequisite to dependent. [Animated trace](docs/assets/dossier/cascade.gif).

| Conventional approach | NexusTwin |
| --- | --- |
| Static status and dependency reporting | Computes downstream blast radius and ranked structural exposure |
| Generative suggestions without quantified trade-offs | Runs seeded experiments on the dependency graph and compares baseline, disruption and recovery |
| A single recommended plan | Searches bounded alternatives and shows rejected candidates with their constraint violations |
| Manual handoff from analysis to action | Persists replayable decision evidence and requires explicit human confirmation before live task creation |

**Potential impact:** software teams can use NexusTwin in sprint planning, release readiness and incident recovery discussions to identify load-bearing work, compare feasible interventions and explain the decision to stakeholders. These are intended workflow benefits, not measured productivity savings.

### A concrete, reproducible example

The [13 December source-level review](docs/INDEPENDENT_VERIFICATION.md) ran a fictional AtlasPay experiment with Payment API delayed by eight modeled days, seed 42, 500 iterations, a 15-day deadline and a 10-point effort budget.

| Baseline mean | Disrupted mean | Recovered mean |
| :---: | :---: | :---: |
| 12.728 days | 20.481 days | 12.728 days |

The fully mitigated experiment recovered **7.753 modeled days**. In a separate infeasible test, all 27 candidates were rejected. These are reproducible source-level simulation results under stated assumptions, **not** observed delivery times, calibrated forecasts or guaranteed savings.

---

<a id="product-screenshots"></a>

## <img src="docs/assets/readme-icons/solid/image.svg" width="24" height="24" align="absmiddle" alt=""> Product experience

These are all twelve product modules, shown in real frames from NexusTwin running inside Jira. Select a screenshot to inspect it at full resolution.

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

The screenshots and main recording predate the v2.1.0 model upgrade (69-test checkpoint). The production YouTube edition includes an updated closing note. The current release adds estimate coverage reporting and replay/precision improvements; the earlier screenshots do not certify those changes or successful live recovery-task execution.

---

<a id="system-architecture"></a>

## <img src="docs/assets/readme-icons/solid/architecture.svg" width="24" height="24" align="absmiddle" alt=""> Built natively on Atlassian Forge

![Jira ingestion, twin, simulation, verification and human approval](docs/assets/dossier/architecture.svg)

*Illustrated architecture.* [Animated architecture](docs/assets/dossier/architecture.gif) · [Full architecture and trust boundaries](docs/ARCHITECTURE.md).

| Atlassian capability | Product responsibility | Inspect |
| --- | --- | --- |
| **Jira global page / Custom UI** | Mission Control inside Jira; graph, simulation, optimizer and approval workflows | [Manifest](manifest.yml) · [UI](static/mission-control/) |
| **Forge functions, Bridge and resolvers** | Validate requests and invoke Jira APIs using the requesting user's authorization | [Resolvers](src/resolvers/) · [Integrations](src/integrations/) |
| **Jira blocking links and remaining estimates** | Construct the live graph and feed available duration inputs into the model | [Jira adapter](src/integrations/) |
| **Forge KVS** | Persist owner-scoped decision records and replay inputs | [Storage](src/storage/) |
| **Native Rovo** | Read-only, natural-language access to computed structural and scenario evidence | [Agent module and action](manifest.yml) |

This is a working Forge application, not a separate website posing as a Jira integration. It uses the actual Jira project graph when a live project is selected. The deterministic computation needs no generative model; Rovo provides the natural-language interface.

<a id="atlassian-rovo"></a>

### Native Rovo — NexusTwin Intelligence

The registered `rovo:agent` module invokes `analyze-organization`, a read-only GET action. It returns actual calculated risk and scenario evidence, identifies whether the source is `DEMO` or live, and discloses incomplete graph coverage. It cannot approve or execute recovery actions.

Try asking:

- Which component has the largest downstream exposure in DEMO?
- Identify the worst disruption scenario.
- Is this analysis based on demo data or a live project?

Native Rovo operation was confirmed by the owner on the development demo site; independent production acceptance remains unverified. [Manifest and agent prompt](manifest.yml).

<details>
<summary><b>Detailed architecture diagrams</b></summary>

![Layered architecture](docs/assets/dossier/layered-architecture.svg)

![Request sequence with human approval](docs/assets/dossier/request-sequence.svg)

[All twelve vector architecture plates](docs/ATLAS.md).

</details>

---

<a id="algorithmic-engineering"></a>

## <img src="docs/assets/readme-icons/solid/calculator.svg" width="24" height="24" align="absmiddle" alt=""> Algorithmic engineering

The core engines are pure computation: graph traversal, seeded scheduling, bounded optimization and encoded-constraint checks, separated from Jira IO and storage.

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

<a id="glossary"></a>

### Scenario enumeration

BlackSwan enumerates every single component and unordered pair: **n + n(n−1)/2**.

| Project | Loaded components | Single scenarios | Pair scenarios | Total |
| --- | ---: | ---: | ---: | ---: |
| AtlasPay (`DEMO`) | 7 | 7 | 21 | **28** |
| NEXUS (live, recorded) | 4 | 4 | 6 | **10** |
| FAC (live, recorded) | 100 | 100 | 4,950 | **5,050** |

These counts represent modeled scenarios, not real failures or a performance benchmark. Live recorded results are owner-confirmed.

### What changed in production v2.1.0

- **Jira estimate integration:** remaining time is converted at eight work hours per day; missing or invalid estimates use a three-day illustrative fallback. Coverage is reported.
- **Reproducibility:** stable per-component draws and insertion-order-independent seeds give equivalent graphs consistent results.
- **Verification:** Axiom checks full-precision worst-case bounds against encoded constraints.
- **Replayable decisions:** saved evidence includes the model version and inputs. Legacy strict decisions must be recomputed.

[Equations, complexity and assumptions](docs/ALGORITHMS.md) · [Kahn ordering animation](docs/assets/dossier/topology.gif) · [Simulation animation](docs/assets/dossier/simulation.gif) · [Recovery animation](docs/assets/dossier/optimization.gif) · [Contract comparison animation](docs/assets/dossier/contracts.gif)

*Animations illustrate algorithms; they are not recordings of the deployed UI.*

<a id="technology-stack"></a>

<details>
<summary><b>Technology stack</b></summary>

| Layer | Implementation |
| --- | --- |
| **Runtime** | Atlassian Forge, Node.js 24, ARM64 |
| **UI** | React 18.3.1, TypeScript 5.9.3, Vite 8.4.1 |
| **Graph** | React Flow 13.0.3, ELK 0.12.x |
| **Visualization** | Recharts 3.11.3, Lucide |
| **Integration** | Forge API 8.5.1, Bridge 7.4.0, Resolver 2.0.2 |
| **Persistence** | Forge KVS 2.1.x |
| **Intelligence** | JavaScript graph, simulation, optimization and verification engines |
| **AI** | Native Rovo agent and read-only analysis action |
| **Testing** | Node test runner; GitHub Actions; TypeScript/Vite build; Forge lint |

</details>

---

<a id="security-and-evidence"></a>
<a id="honesty-ledger"></a>

## <img src="docs/assets/readme-icons/solid/shield.svg" width="24" height="24" align="absmiddle" alt=""> Verification and trust

<p align="center"><a href="docs/TESTING.md"><img src="docs/assets/dossier/release-v2.1.0.svg" width="100%" alt="Production v2.1.0 — 9 December 2026: 77 of 77 tests passed, zero reported npm vulnerabilities, zero Forge lint issues, Runs on Atlassian eligible. Demo recorded at the earlier 69-test checkpoint."></a></p>

### Release evidence and honesty ledger

| Check | Recorded result and basis |
| --- | --- |
| Regression suite | **77/77 passed** on 9 December 2026 (owner's terminal output); [CI](https://github.com/Manu577228/NexusTwin/actions/runs/48326533201) passed unit tests and frontend build. |
| npm dependency scan | **0 vulnerabilities reported** by npm ci in root and active frontend at that checkpoint; not a security audit. |
| Forge lint | No issues reported by the owner's Forge CLI; TypeScript/Vite build passed. |
| Production and Runs on Atlassian | v2.1.0 deployed on 9 December 2026; eligibility confirmed by the owner's Forge CLI. No new permissions or dependencies in that release. |
| Live Jira read and modeled scenarios | Owner confirmed FAC (100 loaded items, 5,050 scenarios) and NEXUS (4 items, 2 blocking links, 10 scenarios). |
| Decision persistence | Owner confirmed saving a live simulation decision. |
| Native Rovo | Owner confirmed operation on the development demo site. |
| Distribution installation | Developer verified installation and mobile Jira app access on 13 December 2026 (IST); not independent tenant acceptance. |
| Actual live Jira writes, cross-tenant acceptance, upgraded production smoke tests | Not independently established by the recorded checks. |

[Source checkpoint](https://github.com/Manu577228/NexusTwin/commit/5b8697d854a5108d5b6b326cac44ae346c396feb) · [Full verification record](docs/TESTING.md) · [Public release evidence](https://nexustwin-alpha.vercel.app/#evidence)

### Additional source verification — 13 December 2026

A separate AI-assisted review of pinned source [9455cb3](https://github.com/Manu577228/NexusTwin/commit/9455cb3b0e41a571ca0eda54de4e41b6fbdb4c03) passed **17 computational checks and 11 mocked resolver control-flow checks**. Coverage overlaps the release suite; these are not 105 distinct tests, an independent professional audit, or live Jira certification. No real Jira writes were performed.

[Verification record and results](docs/INDEPENDENT_VERIFICATION.md) · [Reproduction harness](tests/independent/source-verification.test.mjs)

### Security and human approval

- Jira access uses the requesting user's authorization. Forge KVS decisions are owner-scoped.
- Execution checks explicit confirmation, ownership, evidence digest and the current graph fingerprint; incomplete or changed graphs block execution.
- Synthetic decisions cannot perform live Jira writes. Rovo's action is read-only.
- The duplicate-execution claim and real storage concurrency require independent tenant verification.
- Scopes: `read:jira-work`, `write:jira-work`, `storage:app`. [Security model](docs/SECURITY.md).

### Reproduce locally

```sh
git clone https://github.com/Manu577228/NexusTwin.git
cd NexusTwin
npm ci
npm test
cd static/mission-control && npm ci --include=dev && npm run build
cd ../.. && forge lint
```

Node.js 24 and compatible Forge CLI required. To deploy to an authorized development site, use your own app registration or authorized access. Follow [developer installation](docs/INSTALLATION.md); don't commit credentials.

---

<a id="limitations-and-credits"></a>

## <img src="docs/assets/readme-icons/solid/barrier.svg" width="24" height="24" align="absmiddle" alt=""> Model boundaries

- **Graph scope:** single project, up to 100 issues, recognized blocking links only. Omitted endpoints and incomplete coverage are reported; cyclic graphs are rejected for simulation.
- **Assumptions:** estimate fallback, uncertainty and effort points are illustrative and uncalibrated. No real failure probabilities, guaranteed delivery dates or measured time savings are claimed.
- **Search bounds:** singles and pairs; recovery enumeration is limited to three levels for up to three roots.
- **Verification:** Axiom checks encoded model constraints, not real-world outcomes. A fingerprint is not an immutable history or digital signature.
- **Execution:** no autonomous remediation. Production Rovo and actual live task creation still need independent tenant acceptance.
- **API contracts:** selected OpenAPI drift rules, not exhaustive compatibility analysis.

[Full limitations](docs/LIMITATIONS.md) · [Testing boundaries](docs/TESTING.md)

---

<a id="repository-map"></a>
<a id="troubleshooting-and-faq"></a>

## <img src="docs/assets/readme-icons/solid/folder.svg" width="24" height="24" align="absmiddle" alt=""> Repository and documentation

| Source | Responsibility |
| --- | --- |
| [src/core/](src/core/) | Pure engines |
| [src/integrations/](src/integrations/) · [src/resolvers/](src/resolvers/) | Jira/Rovo adapters and Forge boundaries |
| [src/storage/](src/storage/) | Decision persistence |
| [static/mission-control/](static/mission-control/) | Active React Custom UI |
| [tests/unit/](tests/unit/) | Release regression suite |
| [manifest.yml](manifest.yml) | Forge modules, actions and permissions |
| [docs/](docs/) | Technical dossier and visual assets |

The legacy `static/hello-world` directory is not the active manifest resource and is excluded from the active frontend audit claim.

[Installation](docs/INSTALLATION.md) · [Demo](docs/DEMO.md) · [Architecture](docs/ARCHITECTURE.md) · [Algorithms](docs/ALGORITHMS.md) · [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)

If installation fails, confirm site administrator access. If a graph is empty, start with `DEMO`, then check live project permissions and blocking links. The earlier screenshot values may differ from current outputs because v2.1.0 uses Jira remaining estimates where available.

<a id="meet-nexa-the-ai-ambassador"></a>

### Optional: Meet Nexa

<p align="center"><a href="https://nexustwin-voice-guide.vercel.app/"><img src="docs/assets/figures/fig-10-ambassador.svg" width="100%" alt="Nexa, standalone NexusTwin documentation voice guide"></a></p>

[Talk to Nexa](https://nexustwin-voice-guide.vercel.app/) · [Source](ambassador/index.html) · [Voice setup and boundaries](docs/ambassador/AGENT_SETUP.md) · [Knowledge base](docs/ambassador/KNOWLEDGE_BASE.md)

Nexa is an optional, read-only documentation companion with seven spoken chapters, 50 curated answers and 208 indexed public documentation passages. It uses browser speech by default; availability varies by device. It is separate from the submitted Forge/Rovo application and has no live Jira access or execution permission.

---

<h3 align="center"><i>Break the simulation. Not the organization.</i></h3>
<p align="center"><sub>Designed and built by <a href="https://github.com/Manu577228"><b>Manu Bharadwaj</b></a> · Atlassian Codegeist 2026</sub></p>
<p align="center"><a href="#top">Back to top</a></p>
