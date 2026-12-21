# Verification record / 09

## Production release v2.1.0 — 9 December 2026

The owner supplied local terminal output confirming 77 tests passed, zero failed, skipped or cancelled; root and active frontend npm ci each reported zero vulnerabilities; TypeScript/Vite build and Forge lint passed; Forge deployed v2.1.0 to production and reported Runs on Atlassian eligibility. [Source checkpoint](https://github.com/Manu577228/NexusTwin/commit/5b8697d854a5108d5b6b326cac44ae346c396feb). GitHub Actions independently completed the unit suite and frontend build successfully: [push run](https://github.com/Manu577228/NexusTwin/actions/runs/48326533201) and [pull request run](https://github.com/Manu577228/NexusTwin/actions/runs/48326582061).

Non-blocking build/maintenance warnings: large ELK chunk, React compiler module directive, deprecated whatwg-encoding dependency, and outdated Forge CLI. No claim of comprehensive security certification is made.

Previous checkpoint: 5 December 2026, 69 tests passed; development v4.7.0 deployed. [Historical source](https://github.com/Manu577228/NexusTwin/commit/5437f32ff9980173a78b925ebe33029cae6bf740).

## Reproduction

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
| model-hardening | Estimate coverage, deterministic equivalent graphs, precision boundaries, replay inputs and legacy strict decisions |

These are unit tests, not browser or live tenant certification. Recorded UI evidence is available in the [README gallery](../PROJECT_GUIDE.md#product-screenshots). Pending independent runtime/connector verification: native Rovo action, Jira issue creation and duplicate protection, persisted history reload, cross-account/tenant access, external installation and post-deployment v2.1.0 live smoke tests.

## v2 regression gate

The regression suite covers equivalent-graph reproducibility, precise deadline boundaries, Jira remaining-estimate handling, consistent optimization/timeline inputs and persisted replay evidence. The verification workflow runs the unit suite and active frontend build for pushes and pull requests. The verification gate passed before the owner deployed v2.1.0 to production. Tenant acceptance remains separate from build and deployment success.

## External AI-assisted source checks — 13 December 2026

See the [separate verification record](INDEPENDENT_VERIFICATION.md) and [reproduction harness](../tests/independent/source-verification.test.mjs) for 17 computational and 11 mocked control-flow checks. These overlap with the release suite and do not certify a live tenant.
