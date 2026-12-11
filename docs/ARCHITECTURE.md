# Architecture / 07

![Control plane](assets/dossier/architecture.svg)

[Animated 4K version](assets/dossier/architecture.gif) · [Twelve vector plates](ATLAS.md)

NexusTwin runs as Jira Custom UI and Forge functions. The manifest maps the Jira global page to static/mission-control/build. React invokes named resolvers through Forge Bridge; Jira reads and writes use the requesting user's authorization. Forge KVS holds owner-scoped decision records.

```mermaid
flowchart TD
 UI[Custom UI] --> R[Forge resolver]
 R --> J[Jira API as user]
 J --> G[Graph adapter]
 G --> T[Digital twin]
 T --> B[Risk and BlackSwan]
 T --> S[Simulation and Chronos]
 S --> O[Bounded recovery search]
 O --> A[Axiom checks]
 A --> K[Decision record / KVS]
 K --> H[Human confirmation]
 H --> V[Refetch and compare snapshot]
 V --> J
 RO[Rovo agent] --> B
 classDef blue fill:#EAF2FF,stroke:#0052CC,color:#172B4D
 classDef purple fill:#F1EEFF,stroke:#6554C0,color:#172B4D
 classDef cyan fill:#E5F7FA,stroke:#007C91,color:#172B4D
 classDef amber fill:#FFF4D8,stroke:#946200,color:#172B4D
 classDef green fill:#E7F7EF,stroke:#16784A,color:#172B4D
 classDef red fill:#FDECEF,stroke:#B42335,color:#172B4D
 class UI,R,J,V blue
 class G,T,RO purple
 class S cyan
 class O amber
 class A,K,H green
 class B red
 linkStyle default stroke:#64748B,stroke-width:2px
```

## Boundary details

- Jira adapter recognizes blocking links, deduplicates mirrored edges and reports missing endpoints. The graph is scoped to a single project and capped at 100 issues.
- State hashes fingerprint canonical graph content; a hash is not a full historical archive or a signature.
- Simulation rejects cyclic dependency graphs. Optimization evaluates a bounded set, not arbitrary mitigation plans.
- A feasible decision can be saved with evidence. Execution verifies ownership, confirmation, evidence digest and current graph fingerprint; it rejects incomplete graph coverage before creating a Jira task.
- Rovo analysis is read-only by design. Contract comparison is a separate manual JSON input path, not automatic Confluence ingestion.

See [manifest](../manifest.yml), [resolvers](../src/resolvers/), [decision repository](../src/storage/DecisionRepository.js). The diagram is a logical flow, not a deployment benchmark.
