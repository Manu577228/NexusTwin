<a id="top"></a>

<p align="center"><img src="docs/assets/dossier/hero.svg" width="100%" alt="NexusTwin — Organizational Resilience Intelligence. Break the simulation. Not the organization."></p>

<p align="center"><img src="docs/assets/dossier/codegeist-banner.svg" width="100%" alt="NexusTwin · Atlassian Codegeist 2026 submission"></p>

<h1 align="center">NexusTwin</h1>

<h3 align="center"><i>A digital twin for your Jira dependencies.</i></h3>

<p align="center"><b>Understand the blast radius.</b> &nbsp;→&nbsp; <b>Rehearse the disruption.</b> &nbsp;→&nbsp; <b>Verify the recovery.</b> &nbsp;→&nbsp; <b>Then decide.</b></p>

<p align="center">
  <img alt="Release" src="https://img.shields.io/badge/Production-v2.1.0-0052CC?style=for-the-badge">
  <img alt="Tests" src="https://img.shields.io/badge/Tests-77%2F77_passing-2EA44F?style=for-the-badge">
  <img alt="Forge lint" src="https://img.shields.io/badge/Forge_lint-0_issues-00B8D9?style=for-the-badge">
  <img alt="npm audit" src="https://img.shields.io/badge/npm_audit-0_vulnerabilities-6554C0?style=for-the-badge">
</p>
<p align="center">
  <img alt="Atlassian Forge" src="https://img.shields.io/badge/Atlassian-Forge-0052CC?style=flat-square&logo=atlassian&logoColor=white">
  <img alt="Runs on Atlassian" src="https://img.shields.io/badge/Runs_on_Atlassian-eligible-0747A6?style=flat-square">
  <img alt="Rovo" src="https://img.shields.io/badge/Native-Rovo_agent-6554C0?style=flat-square">
  <img alt="Node" src="https://img.shields.io/badge/Node.js-24-339933?style=flat-square&logo=nodedotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8.4.1-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img alt="Codegeist" src="https://img.shields.io/badge/Codegeist-2026-172B4D?style=flat-square">
</p>

<p align="center"><sub>Created by <a href="https://github.com/Manu577228"><b>Manu Bharadwaj</b></a> &nbsp;·&nbsp; Atlassian Forge &nbsp;·&nbsp; Codegeist 2026</sub></p>

<p align="center">
  <a href="docs/DEMO.md"><b>Judge walkthrough</b></a> ·
  <a href="docs/INSTALLATION.md">Installation</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/ALGORITHMS.md">Algorithms</a> ·
  <a href="docs/TESTING.md">Evidence</a> ·
  <a href="docs/SECURITY.md">Security</a> ·
  <a href="docs/LIMITATIONS.md">Limitations</a> ·
  <a href="https://nexustwin-voice-guide.vercel.app"><b>Talk to Nexa live</b></a>
</p>

<p align="center"><a href="https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drive_link"><img src="./product-demo.svg" width="100%" alt="Watch NexusTwin Product Demo — 4K video on Google Drive"></a></p>

<p align="center"><a href="docs/TESTING.md"><img src="docs/assets/dossier/release-v2.1.0.svg" width="100%" alt="Production v2.1.0 — 9 December 2026. 77/77 tests passed, zero reported npm vulnerabilities, zero Forge lint issues, Runs on Atlassian eligible. Demo recording reflects the earlier 69-test checkpoint."></a></p>
<p align="center"><sub><a href="https://github.com/Manu577228/NexusTwin/actions/runs/48326533201">Passing CI</a> &nbsp;·&nbsp; <a href="https://nexustwin-alpha.vercel.app/#evidence">Live release evidence</a> &nbsp;·&nbsp; <a href="docs/TESTING.md">Verification record</a></sub></p>

<img src="docs/assets/dossier/divider.svg" width="100%" alt="">

<h2 align="center">The submission at a glance</h2>

<table align="center">
  <tr>
    <td align="center" width="16%"><h1>9</h1><sub><b>ENGINES</b></sub></td>
    <td align="center" width="16%"><h1>12</h1><sub><b>MODULES</b></sub></td>
    <td align="center" width="16%"><h1>77</h1><sub><b>TESTS PASSING</b></sub></td>
    <td align="center" width="16%"><h1>0</h1><sub><b>NPM VULNERABILITIES</b></sub></td>
    <td align="center" width="16%"><h1>0</h1><sub><b>FORGE LINT ISSUES</b></sub></td>
    <td align="center" width="16%"><h1>5,050</h1><sub><b>SCENARIOS ON A LIVE 100-ITEM PROJECT</b></sub></td>
  </tr>
</table>

<p align="center"><sub>Figures are scoped to the <a href="#honesty-ledger">Honesty ledger</a>. Nothing here is a forecast of real-world delivery.</sub></p>

---

<a id="table-of-contents"></a>

## <img src="docs/assets/readme-icons/solid/contents.svg" width="24" height="24" align="absmiddle" alt=""> Table of contents

| # | Chapter | What you will find |
| :-: | --- | --- |
| 00 | [<img src="docs/assets/readme-icons/solid/bolt.svg" width="16" height="16" align="absmiddle" alt=""> Judge fast lane](#judge-fast-lane) | The 3-minute path through everything that matters |
| 00+ | [<img src="docs/assets/readme-icons/solid/microphone.svg" width="16" height="16" align="absmiddle" alt=""> Meet Nexa](#meet-nexa-the-ai-ambassador) | Seven-chapter voice guide and optional conversational agent |
| 01 | [<img src="docs/assets/readme-icons/solid/compass.svg" width="16" height="16" align="absmiddle" alt=""> The thesis](#the-thesis) | The problem, the idea, the five-step loop |
| 02 | [<img src="docs/assets/readme-icons/solid/compare.svg" width="16" height="16" align="absmiddle" alt=""> Why it is different](#why-nexustwin-is-different) | What it does that a dashboard or a chatbot does not |
| 03 | [<img src="docs/assets/readme-icons/solid/stack.svg" width="16" height="16" align="absmiddle" alt=""> Technology stack](#technology-stack) | Every layer and version |
| 04 | [<img src="docs/assets/readme-icons/solid/rocket.svg" width="16" height="16" align="absmiddle" alt=""> Installation](#installation) | One-click install and full developer setup |
| 05 | [<img src="docs/assets/readme-icons/solid/timer.svg" width="16" height="16" align="absmiddle" alt=""> Experience in 90 seconds](#experience-in-90-seconds) | The shortest demo |
| 06 | [<img src="docs/assets/readme-icons/solid/map.svg" width="16" height="16" align="absmiddle" alt=""> Step-by-step guide](#step-by-step-guide) | A complete 12-stage tour with expected results |
| 07 | [<img src="docs/assets/readme-icons/solid/image.svg" width="16" height="16" align="absmiddle" alt=""> Product screenshots](#product-screenshots) | Real frames from the recorded demo |
| 08 | [<img src="docs/assets/readme-icons/solid/wave.svg" width="16" height="16" align="absmiddle" alt=""> The intelligence loop](#the-intelligence-loop) | How a failure propagates |
| 09 | [<img src="docs/assets/readme-icons/solid/calculator.svg" width="16" height="16" align="absmiddle" alt=""> Algorithmic engineering](#algorithmic-engineering) | All nine engines, with the math of scenario counts |
| 10 | [<img src="docs/assets/readme-icons/solid/architecture.svg" width="16" height="16" align="absmiddle" alt=""> System architecture](#system-architecture) | Diagrams, data flow, trust boundaries |
| 11 | [<img src="docs/assets/readme-icons/solid/bot.svg" width="16" height="16" align="absmiddle" alt=""> Atlassian Rovo](#atlassian-rovo) | The native agent and what it may and may not do |
| 12 | [<img src="docs/assets/readme-icons/solid/shield.svg" width="16" height="16" align="absmiddle" alt=""> Security and evidence](#security-and-evidence) | Every claim next to its proof |
| 13 | [<img src="docs/assets/readme-icons/solid/scale.svg" width="16" height="16" align="absmiddle" alt=""> Honesty ledger](#honesty-ledger) | Exactly what is and is not claimed |
| 14 | [<img src="docs/assets/readme-icons/solid/folder.svg" width="16" height="16" align="absmiddle" alt=""> Repository map](#repository-map) | Where everything lives |
| 15 | [<img src="docs/assets/readme-icons/solid/stethoscope.svg" width="16" height="16" align="absmiddle" alt=""> Troubleshooting and FAQ](#troubleshooting-and-faq) | Fixes and answers |
| 16 | [<img src="docs/assets/readme-icons/solid/book.svg" width="16" height="16" align="absmiddle" alt=""> Glossary](#glossary) | Plain-language definitions |
| 17 | [<img src="docs/assets/readme-icons/solid/barrier.svg" width="16" height="16" align="absmiddle" alt=""> Limitations and credits](#limitations-and-credits) | The boundaries of the model |

<img src="docs/assets/dossier/divider.svg" width="100%" alt="">

<a id="judge-fast-lane"></a>

## <img src="docs/assets/readme-icons/solid/bolt.svg" width="24" height="24" align="absmiddle" alt=""> Judge fast lane

> [!TIP]
> Short on time? This path shows the whole product in about **three minutes**.

| <img src="docs/assets/readme-icons/solid/timer.svg" width="16" height="16" align="absmiddle" alt=""> Minutes | <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> Do this | <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> You will see |
| :-: | --- | --- |
| **0:00** | Watch the [recorded walkthrough](https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drive_link) or the [short YouTube demo](https://youtu.be/9xYdDPa3ROs?si=dSLe-BuClKYFp0L0) | The product running inside Jira |
| **1:00** | Open [Experience in 90 seconds](#experience-in-90-seconds) | A synthetic company, AtlasPay, ready to explore |
| **2:00** | Read the [Honesty ledger](#honesty-ledger) | Every claim, scoped to what was actually verified |
| **3:00** | Open the [CI run](https://github.com/Manu577228/NexusTwin/actions/runs/48326533201) | Unit suite and frontend build passing |

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<a id="meet-nexa-the-ai-ambassador"></a>

## <img src="docs/assets/readme-icons/solid/microphone.svg" width="24" height="24" align="absmiddle" alt=""> Meet Nexa, the AI ambassador

<p align="center"><a href="https://nexustwin-voice-guide.vercel.app/"><img src="docs/assets/figures/fig-10-ambassador.svg" width="100%" alt="Nexa — monochrome NexusTwin live voice guide"></a></p>

<p align="center">
  <a href="https://nexustwin-voice-guide.vercel.app/"><b><img src="docs/assets/readme-icons/solid/headphones.svg" width="16" height="16" align="absmiddle" alt=""> Talk to Nexa</b></a> &nbsp;·&nbsp;
  <a href="ambassador/index.html">Ambassador source</a> &nbsp;·&nbsp;
  <a href="docs/ambassador/AGENT_SETUP.md">Voice setup and boundaries</a> &nbsp;·&nbsp;
  <a href="docs/ambassador/KNOWLEDGE_BASE.md">Project knowledge base</a>
</p>

Nexa is an independent, **read-only** technical documentation companion. Its black, ivory and silver interface includes an illustrated wireframe runner, a state-reactive vector orb, a conversation console and a five-stage decision workflow. GitHub README links open the standalone guide; GitHub itself does not execute the voice interface.

| <img src="docs/assets/readme-icons/solid/sliders.svg" width="16" height="16" align="absmiddle" alt=""> Experience | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Availability |
| --- | --- |
| **Live voice Q&A** | 50 curated answers and 208 indexed public documentation passages; Google Indian English Female preferred, then Google US English and other available system voices |
| **Voice controls** | Browser speech by default, adjustable 0.92× pace, voice selector, preview and replay |
| **Startup** | Capability checks without a speech-model download in default mode |
| **Continuous conversation** | Opt-in microphone; reopens after each spoken reply; Stop ends the session |
| **Guided tour** | Seven spoken chapters and the original archived 99-second Priti recording |
| **Optional neural speech** | Kokoro Heart via a separate worker; first use downloads model files and can be slower |
| **Boundaries** | Deterministic source-linked retrieval, not an unrestricted LLM; no live Jira access or recovery execution |

> [!NOTE]
> No visitor API key or paid speech API integration is needed. Browser voice and recognition availability vary, and online voices may use network services. The separate voice companion does not alter the native Forge or Rovo product. Code-level greeting, routing and speech-dispatch simulations passed; audible playback and rendering on individual devices remain unverified.

**Run it locally**

```sh
git clone https://github.com/Manu577228/NexusTwin.git
cd NexusTwin
python3 -m http.server 8000
# then open http://localhost:8000/ambassador/
```

<details>
<summary><b><img src="docs/assets/readme-icons/solid/film.svg" width="16" height="16" align="absmiddle" alt=""> Read the seven-chapter narration map</b></summary>

<br>

| Chapter | What Nexa explains |
| --- | --- |
| **1 · Welcome** | The project thesis and the observe-to-approve loop |
| **2 · Digital twin** | AtlasPay, directed edges and Payment API's downstream reach |
| **3 · BlackSwan and risk** | Single and paired disruptions, structural exposure and scenario counts |
| **4 · Seeded simulation** | Reproducible timelines, real estimate coverage and fallback durations |
| **5 · Optimize and verify** | Depth-three recovery search, Axiom constraints and rejected candidates |
| **6 · Rovo and approval** | Read-only analysis and explicit human confirmation |
| **7 · Evidence** | The v2.1.0 checkpoint, verified checks and unresolved limitations |

</details>

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-01.svg" width="100%" alt="Chapter 1: The thesis"></p>

<a id="the-thesis"></a>

## <img src="docs/assets/readme-icons/solid/compass.svg" width="24" height="24" align="absmiddle" alt=""> The thesis

A work item rarely fails in isolation. Its dependents may lose time, a release may slip, and an apparently local decision can become an organizational problem. Jira already records *what blocks what*. Nobody can see what that adds up to.

> **NexusTwin turns Jira blocking relationships into a living directed graph**, evaluates modeled disruptions on it, and presents recovery options with explicit constraints and evidence, so that people decide with the consequences already in front of them.

### <img src="docs/assets/readme-icons/solid/repeat.svg" width="20" height="20" align="absmiddle" alt=""> The five-step loop

| <img src="docs/assets/readme-icons/solid/observe.svg" width="16" height="16" align="absmiddle" alt=""> 01 Observe | <img src="docs/assets/readme-icons/solid/disrupt.svg" width="16" height="16" align="absmiddle" alt=""> 02 Disrupt | <img src="docs/assets/readme-icons/solid/simulate.svg" width="16" height="16" align="absmiddle" alt=""> 03 Simulate | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> 04 Verify | <img src="docs/assets/readme-icons/solid/approve.svg" width="16" height="16" align="absmiddle" alt=""> 05 Approve |
| --- | --- | --- | --- | --- |
| Project graph | Single and paired failures | Seeded alternate timelines | Budget and deadline checks | Explicit human confirmation |
| *What depends on what?* | *What if this breaks, or these two?* | *How could the schedule play out?* | *Does a recovery actually fit the limits?* | *A person decides. Always.* |

> [!IMPORTANT]
> **Production release v2.1.0 — 9 December 2026.**
> - <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> **77/77** unit tests passed
> - <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> **Zero** vulnerabilities reported by npm in the root and active frontend
> - <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> TypeScript/Vite build passed; Forge lint reported **no issues**
> - <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Owner's Forge CLI confirmed successful production deployment and eligibility for **Runs on Atlassian**
> - <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> **Production installation and mobile Jira access passed on 13 December 2026 (IST)** in the developer's recorded installation check
>
> [Source checkpoint](https://github.com/Manu577228/NexusTwin/commit/5b8697d854a5108d5b6b326cac44ae346c396feb) · [Passing CI](https://github.com/Manu577228/NexusTwin/actions/runs/48326533201) · [Verification record](docs/TESTING.md)

### <img src="docs/assets/readme-icons/solid/sparkles.svg" width="20" height="20" align="absmiddle" alt=""> New in v2.1.0

| <img src="docs/assets/readme-icons/solid/new.svg" width="16" height="16" align="absmiddle" alt=""> Upgrade | <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> What it means for you |
| --- | --- |
| **Live Jira remaining estimates** | Simulation uses real remaining estimates when available, with explicit fallback coverage reporting |
| **Order-stable seeds** | Seeded experiments are stable across equivalent graph insertion orders, so the same question gives the same answer |
| **Unrounded Axiom bounds** | Verification uses full-precision worst-case bounds, so nothing passes on a rounding error |
| **Replayable decisions** | Saved decisions retain the model version and replay inputs |

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<a id="why-nexustwin-is-different"></a>

## <img src="docs/assets/readme-icons/solid/compare.svg" width="24" height="24" align="absmiddle" alt=""> Why NexusTwin is different

| <img src="docs/assets/readme-icons/solid/chart.svg" width="16" height="16" align="absmiddle" alt=""> A typical dashboard | <img src="docs/assets/readme-icons/solid/chat.svg" width="16" height="16" align="absmiddle" alt=""> A generic AI chatbot | <img src="docs/assets/readme-icons/solid/brain.svg" width="16" height="16" align="absmiddle" alt=""> **NexusTwin** |
| --- | --- | --- |
| Shows counts and status | Writes confident prose | **Computes** reach, scenarios and timelines on a real graph |
| Reports what happened | May invent causes | Evaluates **what could happen**, with seeds you can replay |
| No notion of limits | No notion of limits | **Budget and deadline constraints** filter every recovery candidate |
| Hides rejected options | Rarely shows alternatives | **Shows rejected candidates** and the evidence for rejecting them |
| Acts or does not | May act without asking | **Never executes without explicit human confirmation** |
| Claims accuracy | Claims fluency | **Scopes every claim** to what was verified, and says what was not |

### <img src="docs/assets/readme-icons/solid/pin.svg" width="20" height="20" align="absmiddle" alt=""> Design principles

1. **Compute, don't guess.** Every number on screen comes from a deterministic engine, not from a language model.
2. **Show the rejected.** A recovery plan is only trustworthy if you can see what was ruled out and why.
3. **Reproducible by default.** Seeded simulation means a colleague can replay your experiment exactly.
4. **Humans hold the pen.** The system proposes. A person approves.
5. **Say what you did not verify.** The honesty ledger is part of the product.

<p align="center"><img src="docs/assets/dossier/sec-02.svg" width="100%" alt="Chapter 2: Technology stack"></p>

<a id="technology-stack"></a>

## <img src="docs/assets/readme-icons/solid/stack.svg" width="24" height="24" align="absmiddle" alt=""> Technology stack

| Layer | Implementation |
| --- | --- |
| <img src="docs/assets/readme-icons/solid/simulate.svg" width="16" height="16" align="absmiddle" alt=""> **Runtime** | Atlassian Forge, Node.js 24, ARM64 |
| <img src="docs/assets/readme-icons/solid/monitor.svg" width="16" height="16" align="absmiddle" alt=""> **UI** | React 18.3.1, TypeScript 5.9.3, Vite 8.4.1 |
| <img src="docs/assets/readme-icons/solid/network.svg" width="16" height="16" align="absmiddle" alt=""> **Graph** | React Flow 13.0.3, ELK 0.12.x |
| <img src="docs/assets/readme-icons/solid/trend.svg" width="16" height="16" align="absmiddle" alt=""> **Visualization** | Recharts 3.11.3, Lucide |
| <img src="docs/assets/readme-icons/solid/plug.svg" width="16" height="16" align="absmiddle" alt=""> **Integration** | Forge API 8.5.1, Bridge 7.4.0, Resolver 2.0.2 |
| <img src="docs/assets/readme-icons/solid/storage.svg" width="16" height="16" align="absmiddle" alt=""> **Persistence** | Forge KVS 2.1.x |
| <img src="docs/assets/readme-icons/solid/brain.svg" width="16" height="16" align="absmiddle" alt=""> **Intelligence** | JavaScript graph, simulation, optimization and verification engines |
| <img src="docs/assets/readme-icons/solid/bot.svg" width="16" height="16" align="absmiddle" alt=""> **AI** | Native Rovo agent and read-only analysis action |
| <img src="docs/assets/readme-icons/solid/flask.svg" width="16" height="16" align="absmiddle" alt=""> **Testing** | Node test runner; GitHub Actions; TypeScript/Vite build; Forge lint |

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-03.svg" width="100%" alt="Chapter 3: Installation"></p>

<a id="installation"></a>

## <img src="docs/assets/readme-icons/solid/rocket.svg" width="24" height="24" align="absmiddle" alt=""> Installation

### Option A — One-click install (recommended)

<p align="center"><a href="https://developer.atlassian.com/console/install/872c63f2-0458-4b6b-b7af-aa816625ca56?signature=AYABeHHx4Ax5Yd3B6imx6qQsVrUAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBUifv8zIur2Y%2Fmjvu5v1XigAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDPcM3tA%2FJTOQrckbWgIBEIA7ld1GpZ3cFkn8hRHlRUKvmtU3q8j2MDq7V4eXToewdH16jHvtNupXiOnJMDgqdrWh8QBo51v8HospHoQAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgFPK2tNg3Lb0WUXqPnLnCGsAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMmAVIHR76OSUNalmgAgEQgDveigmyT2RlS4Uu4W2S9IQg03nCWVNrARPaeXDFlpcrXi1DRYCZY4JjNaHiP2rMqslV2Fa09ABlS%2FIKlQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEASHcjNsXoIEfexC9aHqlpIMAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAyCdNmvFPwWShbpPPACARCAO3C5cbwDwD8NSc32wSYvk%2FH130Y3%2FDvnUgMWsczqXa%2BQavgQi0lKvwx4Q0pui3GQpVV%2BGoboKw%2FNEeCeAgAAAAAMAAAQAAAAAAAAAAAAAAAAADInrjWfTmLp4OqfYXH1z2%2F%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADK5JZSccSqlopoLOTEtiU6Do3ovo%2B8eD7Wqka%2BiSZ64HjlbvNTWrhuFl9mrYf98XLtbzqifIkh3VKfEuNbb1YI7sY0%3D&product=jira"><img alt="Install NexusTwin for Jira" src="https://img.shields.io/badge/Install_NexusTwin_for_Jira-Production_v2.1.0-0052CC?style=for-the-badge&logo=jira&logoColor=white"></a></p>

<p align="center"><sub>Production distribution link · Jira <b>site administrator</b> authorization required</sub></p>

<p align="center"><a href="https://nexustwin-legal-manu-bharadwajs-projects.vercel.app/privacy.html">Privacy policy</a> &nbsp;·&nbsp; <a href="https://nexustwin-legal-manu-bharadwajs-projects.vercel.app/terms.html">Terms of service</a></p>

**Deployment record**

- <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Production v2.1.0 was deployed on **9 December 2026**, confirmed by the owner's Forge CLI.
- <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> The release adds **no new scopes or dependencies**.
- <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> **Installation verified, 13 December 2026 (IST):** the developer installed NexusTwin through its production distribution link in iPhone Safari. Atlassian confirmed installation, NexusTwin appeared under Jira Apps, and Mission Control, Chronos, Axiom and the live Jira integration interface opened. A screen recording was retained.
- <img src="docs/assets/readme-icons/solid/pending.svg" width="16" height="16" align="absmiddle" alt=""> This check verifies installation and mobile app access. It does **not** establish separate-tenant acceptance or full end-to-end functional certification.

**Step by step**

| Step | Action | Result |
| :-: | --- | --- |
| **1** | Open the install link above while signed in as a **Jira site administrator** | The Atlassian consent screen appears |
| **2** | Choose your Jira site and review the permissions | You see exactly what the app requests |
| **3** | Select **Install** | NexusTwin is added to your site |
| **4** | Open NexusTwin from Jira's apps menu | Mission Control loads |
| **5** | Start with the project key `DEMO` | The synthetic AtlasPay twin appears, no real data touched |
| **6** | Later, enter an authorized Jira project key | Live Jira data is read into the twin |

> [!NOTE]
> Synthetic `DEMO` decisions can never create live recovery tasks. Use live Jira only with a project you are authorized to read.

### Option B — Developer setup

<details>
<summary><b><img src="docs/assets/readme-icons/solid/tools.svg" width="16" height="16" align="absmiddle" alt=""> Expand the full developer guide</b></summary>

<br>

**Prerequisites**

| Requirement | Notes |
| --- | --- |
| An Atlassian development site | Free to create; needed for `forge install` |
| Forge CLI | Compatible version, signed in with `forge login` |
| Node.js | The runtime targets Node.js 24 |
| Git and npm | For cloning and installing |

**Commands**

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

**What each command does**

| Command | Purpose |
| --- | --- |
| `npm ci` | Clean, lockfile-exact install of the backend dependencies |
| `npm ci --include=dev` (in `static/mission-control`) | Installs the frontend including build tooling |
| `npm run build` | Produces the production Custom UI bundle with TypeScript and Vite |
| `npm test` | Runs the full unit suite with the Node test runner |
| `forge lint` | Validates the manifest and app against Forge rules |
| `forge deploy` | Uploads the build to Atlassian |
| `forge install` | Installs the deployed app onto your site |

> [!WARNING]
> The existing app registration belongs to its owner. Other developers need authorized access or their own Forge registration. No secrets belong in source control.

See [the complete guide](docs/INSTALLATION.md).

</details>

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-04.svg" width="100%" alt="Chapter 4: Experience in 90 seconds"></p>

<a id="experience-in-90-seconds"></a>

## <img src="docs/assets/readme-icons/solid/timer.svg" width="24" height="24" align="absmiddle" alt=""> Experience in 90 seconds

1. <img src="docs/assets/readme-icons/solid/puzzle.svg" width="16" height="16" align="absmiddle" alt=""> Open NexusTwin in Jira and start with synthetic **AtlasPay**: seven components, nine dependencies.
2. <img src="docs/assets/readme-icons/solid/target.svg" width="16" height="16" align="absmiddle" alt=""> Select **Payment API** and inspect five downstream components.
3. <img src="docs/assets/readme-icons/solid/swan.svg" width="16" height="16" align="absmiddle" alt=""> Explore **BlackSwan**, then simulate a delay and evaluate recovery effort against a deadline.
4. <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Review rejected candidates and save a feasible decision.

> Use live Jira only with an authorized project; synthetic decisions cannot create live recovery tasks. → [Detailed demo script](docs/DEMO.md)

<img src="docs/assets/dossier/divider.svg" width="100%" alt="">

<a id="step-by-step-guide"></a>

## <img src="docs/assets/readme-icons/solid/map.svg" width="24" height="24" align="absmiddle" alt=""> Step-by-step guide

A complete tour of all twelve modules, in the order a real team would use them. Each stage lists what to do, what you should see, and why it matters.

> [!TIP]
> Use the synthetic **AtlasPay** project (`DEMO`) for the tour. It is safe, repeatable and needs no Jira data.

### Stage 1 · Mission Control — see the whole picture

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Open NexusTwin and land on Mission Control
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** An editorial dashboard that frames the resilience workflow
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** One screen to orient: where is the project, and where does the workflow go next

### Stage 2 · Digital Twin — read the dependency graph

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Open the Digital Twin and select **Payment API**
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** A directed graph with arrows from prerequisite to dependent; five downstream components are highlighted
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** The twin is the foundation. Every later result is computed on this graph

> The arrows point from prerequisite to dependent. Red means modeled reachability, not a prediction that an actual failure has occurred.

### Stage 3 · Risk Intelligence — find the load-bearing pieces

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Open Risk Intelligence
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Structural risk and downstream exposure per component, from weighted reach
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** Highlights which items would hurt the most if they stalled, before anything goes wrong

### Stage 4 · BlackSwan Lab — rehearse worst cases

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Open BlackSwan Lab and review the ranked list
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Every single failure and every paired failure, ranked by impact
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** Pairs reveal dangers that single-failure thinking misses

### Stage 5 · Simulation Studio — replay the future

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Choose a seed, set a delay on a component, and run the experiment
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Seeded alternate timelines with experiment constraints
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** The same seed reproduces the same result, so experiments can be shared and checked

### Stage 6 · Chronos — compare three timelines

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Open Chronos after a simulation
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Baseline, disrupted and recovered timelines side by side
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** Shows the cost of disruption and how much a recovery actually wins back

### Stage 7 · Recovery Optimizer — search for fixes

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Set a deadline and a recovery budget, then run the optimizer
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** A bounded search over recovery strategies, including **infeasible** ones with their evidence
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** You see not just the winner but everything that was ruled out

### Stage 8 · Axiom Verification — check the constraints

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Open Axiom for a candidate strategy
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Pass or fail against encoded constraints, with the exact violations listed
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** A recovery that busts the budget or misses the deadline is caught, with proof

> Verification here means checking against the **encoded model constraints**. It is not formal verification of real-world outcomes.

### Stage 9 · Contract Intelligence — catch API drift

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Load two OpenAPI specifications to compare
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** A compatibility assessment from selected drift rules
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** Dependencies are not only tickets; contract changes break teams too

### Stage 10 · Native Rovo — ask in plain language

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Open the **NexusTwin Intelligence** agent inside Jira
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Answers built from calculated structural risk and scenario evidence
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** Natural language on top of computed facts, never instead of them

Example prompts to try:

```text
Which component has the largest downstream exposure in DEMO?
What happens if Payment API is delayed?
Is this analysis based on demo data or a live project?
```

### Stage 11 · Execution Center — approve, never auto-run

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Save a feasible decision and open the Execution Center
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Saved proposals and an explicit approval boundary
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** Nothing is executed without a person confirming it

### Stage 12 · Live Jira — try it on real data

- <img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> **Do:** Enter an authorized live project key
- <img src="docs/assets/readme-icons/solid/eye.svg" width="16" height="16" align="absmiddle" alt=""> **See:** Loaded items, blocking links and modeled scenarios. The recorded example shows 100 items and 5,050 scenarios
- <img src="docs/assets/readme-icons/solid/bulb.svg" width="16" height="16" align="absmiddle" alt=""> **Why:** Same engines, real graph, with Jira remaining estimates feeding the simulation when available

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<a id="product-screenshots"></a>

## <img src="docs/assets/readme-icons/solid/image.svg" width="24" height="24" align="absmiddle" alt=""> Product screenshots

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

<p align="center"><a href="https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drive_link"><b><img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> Full recorded walkthrough (Google Drive)</b></a> &nbsp;·&nbsp; <a href="https://youtu.be/9xYdDPa3ROs?si=dSLe-BuClKYFp0L0"><b><img src="docs/assets/readme-icons/solid/play.svg" width="16" height="16" align="absmiddle" alt=""> Short YouTube demo</b></a></p>

> [!NOTE]
> The recording includes synthetic experiments and a live Jira read from before the v2.1.0 model upgrade. The screenshot gallery documents that earlier interface; it does not show the newly added duration-coverage line or certify independent installation, forecast accuracy or successful live recovery-task execution.

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-05.svg" width="100%" alt="Chapter 5: The intelligence loop"></p>

<a id="the-intelligence-loop"></a>

## <img src="docs/assets/readme-icons/solid/wave.svg" width="24" height="24" align="absmiddle" alt=""> The intelligence loop

![Static AtlasPay dependency graph, red edges show the affected path and blue edges represent the unaffected gateway](docs/assets/dossier/cascade.svg)

<p align="center"><sub><a href="docs/assets/dossier/cascade.gif">Animated breadth-first propagation from PAY-101 through five downstream components</a> (original execution trace) · <i>Illustrated execution trace, not a screen recording.</i></sub></p>

> The arrows point from prerequisite to dependent. Red means modeled reachability, not a prediction that an actual failure has occurred.

### <img src="docs/assets/readme-icons/solid/book.svg" width="20" height="20" align="absmiddle" alt=""> Reading a cascade in four sentences

1. A component is marked as disrupted.
2. A breadth-first walk follows the arrows to every dependent, then their dependents, and so on.
3. Everything reached is the **blast radius** of that disruption.
4. Components not reachable from the disruption are unaffected by it in the model.

<p align="center"><img src="docs/assets/dossier/sec-06.svg" width="100%" alt="Chapter 6: Algorithmic engineering"></p>

<a id="algorithmic-engineering"></a>

## <img src="docs/assets/readme-icons/solid/calculator.svg" width="24" height="24" align="absmiddle" alt=""> Algorithmic engineering

| Fig. | Animation | Illustrates |
| :-: | --- | --- |
| **6.1** | [Animated trace](docs/assets/dossier/topology.gif) · [Vector scheduling plate](docs/assets/atlas/06-simulation.svg) | Kahn topological ordering |
| **6.2** | [Animated trace](docs/assets/dossier/simulation.gif) · [Vector simulation plate](docs/assets/atlas/06-simulation.svg) | Seeded Monte Carlo dependency scheduling |
| **6.3** | [Animated trace](docs/assets/dossier/optimization.gif) · [Vector recovery plate](docs/assets/atlas/07-optimization.svg) | Bounded recovery enumeration |
| **6.4** | [Animated trace](docs/assets/dossier/contracts.gif) | OpenAPI contract comparison |

<sub>All animations are illustrated execution traces, not screen recordings.</sub>

### <img src="docs/assets/readme-icons/solid/gear.svg" width="20" height="20" align="absmiddle" alt=""> The nine engines

| Engine | Method | Source |
| --- | --- | --- |
| <img src="docs/assets/readme-icons/solid/network.svg" width="16" height="16" align="absmiddle" alt=""> `NexusGraph` / `NexusCascade` | BFS, adjacency sets, Kahn ordering | [graph](src/core/graph/NexusGraph.js) · [cascade](src/core/cascade/NexusCascade.js) |
| <img src="docs/assets/readme-icons/solid/swan.svg" width="16" height="16" align="absmiddle" alt=""> `BlackSwan` | Enumerate singles and pairs | [source](src/core/scenarios/BlackSwan.js) |
| <img src="docs/assets/readme-icons/solid/trend-down.svg" width="16" height="16" align="absmiddle" alt=""> `NexusRisk` | Weighted structural reach | [source](src/core/risk/NexusRisk.js) |
| <img src="docs/assets/readme-icons/solid/dice.svg" width="16" height="16" align="absmiddle" alt=""> `NexusSim` / `Chronos` | Seeded DAG scheduling, stable per-component draws, shared Jira duration inputs | [simulation](src/core/simulation/NexusSim.js) · [comparison](src/core/simulation/Chronos.js) |
| <img src="docs/assets/readme-icons/solid/search.svg" width="16" height="16" align="absmiddle" alt=""> `NexusOptimize` | Exhaustive three-level bounded search | [source](src/core/optimization/NexusOptimize.js) |
| <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> `Axiom` | Constraint filtering, full-precision worst-case bounds and violation evidence | [source](src/core/verification/Axiom.js) |
| <img src="docs/assets/readme-icons/solid/hourglass.svg" width="16" height="16" align="absmiddle" alt=""> `DurationModel` | Jira remaining estimates converted at 8 work hours/day; 3-day fallback with coverage reporting | [source](src/core/simulation/DurationModel.js) |
| <img src="docs/assets/readme-icons/solid/fingerprint.svg" width="16" height="16" align="absmiddle" alt=""> `NexusState` | Canonical snapshot fingerprint | [source](src/core/state/NexusState.js) |
| <img src="docs/assets/readme-icons/solid/scroll.svg" width="16" height="16" align="absmiddle" alt=""> `SpecSync` | Selected OpenAPI drift rules | [source](src/core/contracts/SpecSync.js) |

### <img src="docs/assets/readme-icons/solid/hash.svg" width="20" height="20" align="absmiddle" alt=""> Where the scenario counts come from

`BlackSwan` enumerates every single component and every unordered pair. For *n* components that is **n + n(n−1)/2** scenarios.

| Project | Components (n) | Singles | Pairs | Total scenarios |
| --- | :-: | :-: | :-: | :-: |
| NEXUS (live, recorded) | 4 | 4 | 6 | **10** |
| AtlasPay (synthetic) | 7 | 7 | 21 | 28 *(arithmetic from the formula)* |
| FAC (live, recorded) | 100 | 100 | 4,950 | **5,050** |

The recorded live figures (10 and 5,050) match the formula exactly.

### <img src="docs/assets/readme-icons/solid/dice.svg" width="20" height="20" align="absmiddle" alt=""> Why seeded simulation matters

| Property | Benefit |
| --- | --- |
| Same seed, same graph, same inputs | Identical result every time |
| Stable per-component draws | Changing one component does not reshuffle the randomness of the others |
| Insertion-order independence (v2.1.0) | Equivalent graphs built in a different order still produce the same experiment |
| Model version stored with each decision | A saved decision can be replayed and audited later |

### <img src="docs/assets/readme-icons/solid/hourglass.svg" width="20" height="20" align="absmiddle" alt=""> How durations are chosen

```text
If Jira has a remaining estimate for an item
    → convert at 8 work hours per day
Else
    → use the 3-day illustrative fallback
Always
    → report how much of the graph was covered by real estimates
```

<details>
<summary><b><img src="docs/assets/readme-icons/solid/ruler.svg" width="16" height="16" align="absmiddle" alt=""> Mathematical detail and complexity</b></summary>

<br>

Read [the algorithm notes](docs/ALGORITHMS.md) for equations, complexity, assumptions and reproduction. Verification refers to encoded model constraints, not formal verification of real-world outcomes.

</details>

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-07.svg" width="100%" alt="Chapter 7: System architecture"></p>

<a id="system-architecture"></a>

## <img src="docs/assets/readme-icons/solid/architecture.svg" width="24" height="24" align="absmiddle" alt=""> System architecture

![Jira ingestion, twin, simulation, verification and human approval](docs/assets/dossier/architecture.svg)

<p align="center"><sub><a href="docs/assets/dossier/architecture.gif">Animated 4K version</a> · <i>Illustrated execution trace, not a screen recording.</i> · <a href="docs/ARCHITECTURE.md">Architecture and trust boundaries</a> · <a href="docs/ATLAS.md">All twelve vector architecture plates</a></sub></p>

### <img src="docs/assets/readme-icons/solid/layers.svg" width="20" height="20" align="absmiddle" alt=""> Layered view

<p align="center"><img src="docs/assets/dossier/layered-architecture.svg" width="100%" alt="Layered NexusTwin architecture: Jira and read-only Rovo through Forge integrations and resolvers, pure graph, risk, simulation, optimization and verification engines, then Mission Control, Forge KVS and explicit human approval."></p>

<p align="center"><sub><a href="docs/assets/dossier/layered-architecture.svg">Open full-size vector diagram</a></sub></p>

### <img src="docs/assets/readme-icons/solid/refresh.svg" width="20" height="20" align="absmiddle" alt=""> One request, end to end

<p align="center"><img src="docs/assets/dossier/request-sequence.svg" width="100%" alt="NexusTwin request sequence: 14 interactions across User, Mission Control, Forge Resolver, Jira, Core Engines and Forge KVS. Read project context, compute and verify recovery, save a decision; execution requires explicit human confirmation."></p>

<p align="center"><sub><a href="docs/assets/dossier/request-sequence.svg">Open full-size vector sequence diagram</a></sub></p>

### <img src="docs/assets/readme-icons/solid/trust.svg" width="20" height="20" align="absmiddle" alt=""> Trust boundaries

| Boundary | Rule |
| --- | --- |
| **Engines are pure** | `src/core` holds computation only; no network, no storage side effects |
| **Rovo is read-only** | The agent's analysis action reads and calculates; it cannot approve or execute |
| **Approval is human** | Recovery is never started automatically |
| **Synthetic is sealed** | `DEMO` decisions cannot create live recovery tasks |
| **No new scopes in v2.1.0** | The release adds no new permissions or dependencies |

<p align="center"><img src="docs/assets/dossier/sec-08.svg" width="100%" alt="Chapter 8: Atlassian Rovo"></p>

<a id="atlassian-rovo"></a>

## <img src="docs/assets/readme-icons/solid/bot.svg" width="24" height="24" align="absmiddle" alt=""> Atlassian Rovo

**NexusTwin Intelligence** is registered as a native Rovo agent. Its analysis action reads graph context and returns calculated structural risk and scenario evidence. It must distinguish `DEMO` from live project data, disclose incomplete coverage and never approve or execute recovery. The owner confirmed native Rovo operation in the development demo site; independent production acceptance remains unverified.

| <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> The agent does | <img src="docs/assets/readme-icons/solid/ban.svg" width="16" height="16" align="absmiddle" alt=""> The agent never does |
| --- | --- |
| Read graph context | Approve a recovery |
| Return calculated structural risk | Execute a recovery |
| Return scenario evidence | Present demo data as live data |
| Disclose incomplete coverage | Hide gaps in what it knows |

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-09.svg" width="100%" alt="Chapter 9: Security and evidence"></p>

<a id="security-and-evidence"></a>

## <img src="docs/assets/readme-icons/solid/shield.svg" width="24" height="24" align="absmiddle" alt=""> Security and evidence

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
| Production distribution-link installation and mobile app access | Passed, 13 December 2026 (IST) | Developer screen recording |
| Live Jira writes / separate-tenant acceptance | Outside the scope of the recorded installation check | Not established by this evidence |

<p align="center"><a href="docs/SECURITY.md">Security model</a> &nbsp;·&nbsp; <a href="docs/TESTING.md">Testing and reproduction</a></p>

### <img src="docs/assets/readme-icons/solid/microscope.svg" width="20" height="20" align="absmiddle" alt=""> External AI-assisted source verification — 13 December 2026

<p align="center"><a href="docs/INDEPENDENT_VERIFICATION.md"><img src="docs/assets/dossier/independent-verification.svg" width="100%" alt="28 of 28 additional source checks passed: 8 graph, 9 simulation, 11 mocked execution; developer installation verified separately; independent live tenant acceptance pending."></a></p>

A separate AI-assisted review executed the JavaScript source at [9455cb3](https://github.com/Manu577228/NexusTwin/commit/9455cb3b0e41a571ca0eda54de4e41b6fbdb4c03): **17 standalone computational checks and 11 mocked resolver control-flow checks passed**. This evidence overlaps with the 77-test release checkpoint and is not an independent professional audit or live Jira acceptance. No real Jira writes were performed.

<p align="center"><a href="docs/INDEPENDENT_VERIFICATION.md">Full verification record</a> &nbsp;·&nbsp; <a href="tests/independent/source-verification.test.mjs">Reproduction harness</a></p>

### <img src="docs/assets/readme-icons/solid/repeat.svg" width="20" height="20" align="absmiddle" alt=""> Reproduce the evidence yourself

```sh
npm ci
npm test
cd static/mission-control && npm ci --include=dev && npm run build
cd ../.. && forge lint
```

<img src="docs/assets/dossier/divider.svg" width="100%" alt="">

<a id="honesty-ledger"></a>

## <img src="docs/assets/readme-icons/solid/scale.svg" width="24" height="24" align="absmiddle" alt=""> Honesty ledger

> [!IMPORTANT]
> **Trust is the product.** This table keeps every claim tied to what was actually shown.

| Statement | Status |
| --- | :-: |
| The unit suite passes (77/77) and CI is green | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Verified |
| Production v2.1.0 is deployed and eligible for Runs on Atlassian | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Verified by owner's Forge CLI |
| Live Jira reads and simulations work on the owner's sites | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Confirmed by owner |
| A live simulation decision can be saved | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Confirmed by owner |
| Native Rovo works on the development demo site | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> Confirmed by owner |
| Production distribution link installs NexusTwin and opens the app | <img src="docs/assets/readme-icons/solid/check.svg" width="16" height="16" align="absmiddle" alt=""> **Passed — verified by developer on iPhone Safari, 13 December 2026 (IST)** |
| Live recovery tasks can be created in Jira | <img src="docs/assets/readme-icons/solid/pending.svg" width="16" height="16" align="absmiddle" alt=""> **Not independently verified** |
| Forecasts match real-world delivery dates | <img src="docs/assets/readme-icons/solid/ban.svg" width="16" height="16" align="absmiddle" alt=""> **Not claimed** |
| Failure probabilities are calibrated | <img src="docs/assets/readme-icons/solid/ban.svg" width="16" height="16" align="absmiddle" alt=""> **Not claimed** |
| Recovery runs autonomously | <img src="docs/assets/readme-icons/solid/ban.svg" width="16" height="16" align="absmiddle" alt=""> **Never claimed, and by design impossible** |

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-10.svg" width="100%" alt="Chapter 10: Repository map"></p>

<a id="repository-map"></a>

## <img src="docs/assets/readme-icons/solid/folder.svg" width="24" height="24" align="absmiddle" alt=""> Repository map

| Location | Responsibility |
| --- | --- |
| [`src/core`](src/core/) | Pure intelligence engines |
| [`src/integrations`](src/integrations/) | Jira and Rovo adapters |
| [`src/resolvers`](src/resolvers/) | Forge invocation boundaries |
| [`src/storage`](src/storage/) | Decision persistence |
| [`static/mission-control`](static/mission-control/) | Active Custom UI |
| [`tests/unit`](tests/unit/) | Unit regression evidence |
| [`docs`](docs/) | Technical dossier and visual assets |
| [`ambassador`](ambassador/) | Standalone Nexa narrated tour and optional voice widget |
| [`docs/ambassador`](docs/ambassador/) | Setup, system prompt and knowledge base |
| [`docs/assets/figures`](docs/assets/figures/) | Nexa ambassador banner |

<sub>The legacy `static/hello-world` directory is not the active manifest resource and is excluded from the active frontend audit claim.</sub>

### <img src="docs/assets/readme-icons/solid/books.svg" width="20" height="20" align="absmiddle" alt=""> Documentation index

| Document | Read it for |
| --- | --- |
| [DEMO](docs/DEMO.md) | The detailed judge walkthrough script |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Components and trust boundaries |
| [ALGORITHMS](docs/ALGORITHMS.md) | Equations, complexity and assumptions |
| [INSTALLATION](docs/INSTALLATION.md) | Full installation guide |
| [TESTING](docs/TESTING.md) | Verification record and reproduction |
| [SECURITY](docs/SECURITY.md) | Security model |
| [LIMITATIONS](docs/LIMITATIONS.md) | Boundaries of the model |
| [Nexa setup](docs/ambassador/AGENT_SETUP.md) | Guided-tour hosting and optional conversational agent configuration |
| [Nexa knowledge base](docs/ambassador/KNOWLEDGE_BASE.md) | Grounded project facts and evidence boundaries |

<img src="docs/assets/dossier/divider.svg" width="100%" alt="">

<a id="troubleshooting-and-faq"></a>

## <img src="docs/assets/readme-icons/solid/stethoscope.svg" width="24" height="24" align="absmiddle" alt=""> Troubleshooting and FAQ

<details>
<summary><b><img src="docs/assets/readme-icons/solid/lock.svg" width="16" height="16" align="absmiddle" alt=""> I cannot install the app</b></summary>

<br>

The install link requires **site administrator** authorization on the target Jira site. Sign in as an administrator, or ask one to install. The developer successfully verified the distribution-link installation and mobile app access on 13 December 2026 (IST). Please report any installation problem you encounter.

</details>

<details>
<summary><b><img src="docs/assets/readme-icons/solid/inbox.svg" width="16" height="16" align="absmiddle" alt=""> The app opens but shows no data</b></summary>

<br>

Start with the project key `DEMO` to confirm the app works. For a live project, check that you are authorized to read it and that it has issues with blocking links. A project with no blocking links produces a graph with no edges.

</details>

<details>
<summary><b><img src="docs/assets/readme-icons/solid/hash.svg" width="16" height="16" align="absmiddle" alt=""> The numbers look different from the screenshots</b></summary>

<br>

The screenshots come from the recording made before the v2.1.0 upgrade. v2.1.0 uses live remaining estimates when available and reports duration coverage, so simulation outputs can legitimately differ.

</details>

<details>
<summary><b><img src="docs/assets/readme-icons/solid/tools.svg" width="16" height="16" align="absmiddle" alt=""> <code>forge deploy</code> fails in developer setup</b></summary>

<br>

Build the frontend first (`npm run build` inside `static/mission-control`), run `forge lint`, and make sure you are logged in with `forge login`. Remember the existing app registration belongs to its owner; use your own Forge registration.

</details>

<details>
<summary><b><img src="docs/assets/readme-icons/solid/crystal.svg" width="16" height="16" align="absmiddle" alt=""> Is this predicting when my project will slip?</b></summary>

<br>

No. It models **what could happen** under stated assumptions. Costs are illustrative and duration uncertainty is uncalibrated. No guaranteed delivery dates are claimed.

</details>

<details>
<summary><b><img src="docs/assets/readme-icons/solid/bot.svg" width="16" height="16" align="absmiddle" alt=""> Can the AI agent change my Jira data?</b></summary>

<br>

No. The Rovo action is read-only and the agent must never approve or execute recovery. Recovery needs explicit human confirmation.

</details>

<details>
<summary><b><img src="docs/assets/readme-icons/solid/network.svg" width="16" height="16" align="absmiddle" alt=""> Why a graph and not just a report?</b></summary>

<br>

Impact travels along dependencies. A graph makes second- and third-order effects computable instead of guessable.

</details>

<details>
<summary><b><img src="docs/assets/readme-icons/solid/ban.svg" width="16" height="16" align="absmiddle" alt=""> Why are rejected options shown?</b></summary>

<br>

A recommendation is only as credible as the alternatives it beat. Showing infeasible candidates and their violations lets you audit the reasoning.

</details>

<a id="glossary"></a>

## <img src="docs/assets/readme-icons/solid/book.svg" width="24" height="24" align="absmiddle" alt=""> Glossary

| Term | Plain meaning |
| --- | --- |
| **Digital twin** | A computable model of your project's dependencies that you can experiment on safely |
| **Blocking link** | A Jira relationship where one item must finish before another can proceed |
| **Blast radius** | Everything reachable downstream from a disrupted component |
| **BFS** | Breadth-first search; walks the graph level by level |
| **Kahn ordering** | A method that orders items so every prerequisite comes before its dependents |
| **DAG** | Directed acyclic graph; arrows with no loops |
| **Seed** | A starting number that makes random simulation repeatable |
| **Monte Carlo** | Running many random trials to see the range of outcomes |
| **BlackSwan** | Here, the enumeration of single and paired failures |
| **Axiom** | The constraint checker for budget and deadline |
| **Fingerprint** | A canonical signature of a project snapshot, used to tell whether inputs changed |
| **KVS** | Forge key-value storage, where decisions are saved |
| **Rovo** | Atlassian's AI platform; NexusTwin ships a native agent for it |

<p align="right"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> back to top</a></p>

<p align="center"><img src="docs/assets/dossier/sec-11.svg" width="100%" alt="Chapter 11: Limitations and credits"></p>

<a id="limitations-and-credits"></a>

## <img src="docs/assets/readme-icons/solid/barrier.svg" width="24" height="24" align="absmiddle" alt=""> Limitations and credits

<img src="docs/assets/dossier/note.svg" width="100%" alt="A verified decision is only as strong as the assumptions it was tested against.">

This production-deployed hackathon application uses bounded graph coverage, available Jira remaining estimates with an illustrative fallback, illustrative costs and uncalibrated duration uncertainty. No real failure probabilities, guaranteed delivery dates or autonomous remediation are claimed. See [limitations](docs/LIMITATIONS.md). All animations are schematic; they are not screenshots of the deployed app. The cover figure is an illustrative topology, not AtlasPay data.

<img src="docs/assets/dossier/divider.svg" width="100%" alt="">

<h3 align="center"><i>Break the simulation. Not the organization.</i></h3>

<p align="center"><sub>Designed and built by <a href="https://github.com/Manu577228"><b>Manu Bharadwaj</b></a> · Atlassian Codegeist 2026</sub></p>

<p align="center"><a href="#top"><img src="docs/assets/readme-icons/solid/arrow-up.svg" width="16" height="16" align="absmiddle" alt=""> Back to top</a></p>
