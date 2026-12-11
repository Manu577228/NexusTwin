# NexusTwin knowledge base for Nexa

Use only documented facts. Distinguish historical checkpoints from current verification.

## Project and loop
NexusTwin is a digital twin for Jira dependencies, built by Manu Bharadwaj on Atlassian Forge for Codegeist 2026. Observe the directed dependency graph, disrupt single or paired components, simulate seeded timelines, verify deadline and budget, and require human approval. Break the simulation. Not the organization.

## Release
Production v2.1.0, 9 December 2026 (owner's Forge CLI); 77/77 tests passed, root and active frontend npm audits reported no vulnerabilities, CI and TypeScript/Vite build passed, Forge lint clean, Runs on Atlassian eligible. The demo records an earlier 69-test checkpoint. v2.1.0 uses Jira remaining estimates, order-stable seeds, unrounded Axiom bounds, and versioned replay inputs; no new scopes/dependencies.

## Twelve modules
Mission Control; Digital Twin; Risk Intelligence; BlackSwan Lab; Simulation Studio; Chronos; Recovery Optimizer; Axiom Verification; Contract Intelligence; Native Rovo; Execution Center; Live Jira integration.

## Engines
- NexusGraph/NexusCascade: adjacency sets, BFS, Kahn ordering; arrows from prerequisite to dependent.
- BlackSwan: n singles + n(n-1)/2 unordered pairs. NEXUS 4 items = 10; synthetic AtlasPay 7 = 28; FAC 100 loaded items = 5,050.
- NexusRisk: weighted structural reach. AtlasPay has seven components, nine dependencies; Payment API reaches five downstream components.
- NexusSim/Chronos: seeded dependency scheduling, stable per-component draws, baseline/disrupted/recovered timelines. Equivalent graphs give identical experiments for the same inputs.
- NexusOptimize: exhaustive bounded depth-three search.
- Axiom: constraint filtering, full-precision worst-case bounds and rejected-plan violations.
- DurationModel: Jira remaining estimates at 8 work hours/day, 3-day illustrative fallback, coverage reporting.
- NexusState: canonical snapshot fingerprint.
- SpecSync: selected OpenAPI drift rules.

## Architecture
Forge Node.js 24 ARM64; React 18.3.1, TypeScript 5.9.3, Vite 8.4.1, React Flow 13.0.3, ELK 0.12.x, Recharts 3.11.3, Lucide. Forge API 8.5.1, Bridge 7.4.0, Resolver 2.0.2, KVS 2.1.x. Jira integration reads authorized issues, resolvers invoke pure core engines, Mission Control renders evidence, KVS persists decisions with replay inputs. Native Rovo reads computed context; it does not approve or execute.

## Demo
Use Jira administrator-authorized install link from README. Begin with synthetic DEMO (AtlasPay), select Payment API, inspect BlackSwan, simulate delay, compare and optimize recovery, review rejected candidates and save a feasible decision. DEMO cannot create live tasks. Live data requires authorized project access.

## Honesty ledger
Owner confirmed live Jira reads and simulations (FAC 100 loaded items, 5,050 scenarios; NEXUS 4 items, 2 blocking links, 10 scenarios, 100% maximum reach), saved live decision, native Rovo on development site. Independent installation and live recovery task creation not verified. Costs illustrative, uncertainty uncalibrated, bounded coverage. No forecast accuracy, failure probabilities, guaranteed delivery dates or autonomous recovery claimed. Verification only checks encoded model constraints. Animations and diagrams are schematic, not deployed UI screenshots.

See the repository README, docs/ALGORITHMS.md, docs/ARCHITECTURE.md, docs/TESTING.md, docs/SECURITY.md and docs/LIMITATIONS.md.
