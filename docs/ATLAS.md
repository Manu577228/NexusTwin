# Architecture atlas / 12 plates

> Logical engineering drawings. Slate connectors indicate selected data or control relationships, not network latency. Colors identify responsibilities: blue for Jira/Forge, purple for intelligence, cyan for simulation, amber for recovery search, green for verification and authorization, red for modeled risk or failure, slate for supporting records. These figures are schematic, not screenshots.

## 01 / System context

![System context](assets/atlas/01-context.svg)

Where organizational context becomes evidence. Native Rovo calls its separate read-only Forge action; see figure 09.

- Jira user → Custom UI
- Custom UI → Forge Bridge
- Forge Bridge → Forge functions
- Forge functions → Jira REST API
- Forge functions → Forge KVS

## 02 / Container architecture

![Container architecture](assets/atlas/02-containers.svg)

Runtime responsibilities and boundaries. Application architecture / logical containers, not independent microservices.

- React workspaces → Forge Bridge
- Forge Bridge → Resolvers
- Resolvers → Jira adapter
- Resolvers → Core engines
- Resolvers → Decision repository

## 03 / Computational core

![Computational core](assets/atlas/03-components.svg)

Selected dependencies between engine families. NexusState fingerprints graph content; SpecSync is an independent contract comparison path.

- NexusGraph → NexusCascade
- NexusCascade → BlackSwan / Risk
- NexusGraph → NexusSim / Chronos
- NexusSim / Chronos → NexusOptimize
- NexusOptimize → Axiom

## 04 / Jira ingestion

![Jira ingestion](assets/atlas/04-ingestion.svg)

From authorized project key to bounded graph. Only accessible work items are represented. Absence of a link is not proof of independence.

- Project key → Jira search
- Jira search → Pagination
- Pagination → Graph adapter
- Graph adapter → Graph snapshot
- Graph snapshot → Coverage

## 05 / Intelligence loop

![Intelligence loop](assets/atlas/05-intelligence.svg)

A disruption becomes an evidence-backed proposal. Chronos compares baseline, disrupted and recovered timelines with matched seeds.

- Graph → Disruption
- Disruption → NexusSim
- NexusSim → NexusOptimize
- NexusOptimize → Axiom
- Axiom → Decision record

## 06 / Simulation execution

![Simulation execution](assets/atlas/06-simulation.svg)

One sample of dependency-aware scheduling. Repeated samples are illustrative; unlimited parallel capacity and fixed model assumptions.

- Seed → Duration factor
- Duration factor → Topological order
- Topological order → Start / finish
- Start / finish → Completion
- Completion → Distribution

## 07 / Recovery search

![Recovery search](assets/atlas/07-optimization.svg)

Three choices per disrupted component. No intervention / half / full mitigation cost 0 / 2 / 5 points.

- Disruptions → Enumerate
- Enumerate → Simulate
- Simulate → Rank
- Rank → Axiom filter
- Axiom filter → Select

## 08 / Decision lifecycle

![Decision lifecycle](assets/atlas/08-decision.svg)

Explicit authorization before Jira writes. Implementation states shown; independent live write-path acceptance remains unverified.

- Pending approval → Validate
- Validate → Recheck
- Recheck → Executing
- Executing → Executed
- Executing → Reconciliation

## 09 / Native Rovo

![Native Rovo](assets/atlas/09-rovo.svg)

Conversation backed by computed evidence. Read-only action; recovery approval lives in the separate Execution Center.

- User → Rovo agent
- Rovo agent → Forge action
- Forge action → Graph analysis
- Graph analysis → Evidence
- Evidence → Rovo response

## 10 / Trust boundaries

![Trust boundaries](assets/atlas/10-security.svg)

Checks on the live write path. Checks are implemented controls, not a formal security guarantee.

- User confirmation → Owner / digest
- Owner / digest → Current graph
- Current graph → Coverage / hash
- Coverage / hash → Execution claim
- Execution claim → Jira POST

## 11 / Deployment atlas

![Deployment atlas](assets/atlas/11-deployment.svg)

Source to Jira installation. Production deployed 5 Dec 2026; independent installation not verified.

- Git main → Frontend build
- Frontend build → Forge deploy
- Forge deploy → Production
- Production → Distribution
- Distribution → Jira site

## 12 / Repository anatomy

![Repository anatomy](assets/atlas/12-repository.svg)

Source layout and engineering evidence. Documentation and tests accompany the code; no runtime dependency on docs.

- static/mission-control → src/resolvers
- src/resolvers → src/core
- src/resolvers → src/integrations
- src/resolvers → src/storage

[Architecture detail](ARCHITECTURE.md) · [Algorithms](ALGORITHMS.md) · [Security](SECURITY.md) · [Source](../src/)
