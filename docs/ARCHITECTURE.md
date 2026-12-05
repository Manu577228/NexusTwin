# Architecture / 07

![Control plane](assets/dossier/architecture.gif)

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
 classDef mono fill:#f5f5f5,stroke:#111,color:#111
 class UI,R,J,G,T,B,S,O,A,K,H,V,RO mono
 linkStyle default stroke:#bc2626,stroke-width:2px
```

## Boundary details

- Jira adapter recognizes blocking links, deduplicates mirrored edges and reports missing endpoints. The graph is scoped to a single project and capped at 100 issues.
- State hashes fingerprint canonical graph content; a hash is not a full historical archive or a signature.
- Simulation rejects cyclic dependency graphs. Optimization evaluates a bounded set, not arbitrary mitigation plans.
- A feasible decision can be saved with evidence. Execution verifies ownership, confirmation, evidence digest and current graph fingerprint; it rejects incomplete graph coverage before creating a Jira task.
- Rovo analysis is read-only by design. Contract comparison is a separate manual JSON input path, not automatic Confluence ingestion.

See [manifest](../manifest.yml), [resolvers](../src/resolvers/), [decision repository](../src/storage/DecisionRepository.js). The diagram is a logical flow, not a deployment benchmark.
