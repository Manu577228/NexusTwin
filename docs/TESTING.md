# Verification record / 09

Recorded local results on 5 December 2026: 69 passed, zero failed; Forge lint no issues; root npm audit zero findings after removal of 99 legacy packages. Active frontend audit previously zero; TypeScript and Vite build passed. Development deployment v4.7.0 succeeded before final ESLint removal. Source checkpoint: [5437f32](https://github.com/Manu577228/NexusTwin/commit/5437f32ff9980173a78b925ebe33029cae6bf740).

```sh
npm ci
npm audit
npm test
forge lint
cd static/mission-control
npm ci --include=dev
npm audit
npm run build
```

| Suite | Scope |
| --- | --- |
| nexus-graph, graph-resolvers | Graph topology, reachability, validation |
| jira-graph | Link direction, deduplication, omitted edges |
| risk, scenarios | Structural scores and scenario discovery |
| intelligence | Determinism, timelines, optimization, constraints |
| decisions | Ownership, evidence and task construction |
| contracts | Selected OpenAPI drift cases |

These are unit tests, not browser or live tenant certification. Recorded UI evidence is available in the [README gallery](../README.md#product-screenshots). Pending independent runtime/connector verification: native Rovo action, Jira issue creation and duplicate protection, persisted history reload, cross-account/tenant access, external installation and exact final production revision.

## v2 regression gate

The regression suite covers equivalent-graph reproducibility, precise deadline boundaries, Jira remaining-estimate handling, consistent optimization/timeline inputs and persisted replay evidence. The verification workflow runs the unit suite and active frontend build for pushes and pull requests. A passing run is required before promoting this revision; no production deployment or tenant acceptance is claimed by this change.
