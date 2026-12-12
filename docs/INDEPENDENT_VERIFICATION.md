# External AI-assisted source verification

**13 December 2026 (IST) · Historical source checkpoint:** [9455cb3](https://github.com/Manu577228/NexusTwin/commit/9455cb3b0e41a571ca0eda54de4e41b6fbdb4c03)

A ChatGPT-assisted review retrieved the actual JavaScript source at the pinned commit and executed 28 targeted checks in an isolated JavaScript harness. All 28 passed in that session. This is source-level evidence, not third-party professional certification, a security audit, a Forge deployment or an authenticated Jira acceptance test.

![External source verification summary](assets/dossier/independent-verification.svg)

## Recorded results

| Group | Passed | Scope |
| --- | ---: | --- |
| Graph and scenario analysis | 8/8 | Actual graph, cascade, risk and Jira adapter functions |
| Simulation and recovery | 9/9 | Actual Monte Carlo, Chronos, optimizer and Axiom functions |
| Execution control flow | 11/11 | Actual resolver with explicit mocked services |
| Total | 28/28 | Zero failures observed in the review session |

The existing 77/77 release unit-test checkpoint is separate. Coverage overlaps; do not count these as 105 distinct tests.

### Graph and scenario analysis

| Check | Observed |
| --- | --- |
| AtlasPay topology | 7 nodes, 9 edges |
| Scenario discovery | 28 scenarios: 7 single, 21 paired |
| Payment API cascade | 5 downstream nodes, 3 hops; 85.71% total impact |
| Risk methodology | Average risk 35.86; uncalibrated structural heuristic |
| 100 generated Jira-shaped items, no blocking links | 5,050 scenarios; 2% maximum reach |
| Jira chain and estimates | 3 impacted, 2 hops; 2, 0, 1 days |
| External dependency coverage | 1 omitted dependency |
| Unknown disruption | Rejected |

The 100-item input was generated for this review, matching the shape of the recorded FAC example. It was not retrieved from FAC; no private Jira data was accessed.

### Simulation and recovery

| Check | Observed |
| --- | --- |
| Fixed-seed reproducibility | Identical output, 500 iterations |
| Disruption increases mean | 12.728 → 20.481 modeled days |
| Full mitigation | Baseline distribution restored |
| Ordered percentiles | P50 20.459, P90 21.596, P95 21.844, upper bound 23 |
| Chronos timeline comparison | 12.728 / 20.481 / 12.728 days; 7.753 days recovered |
| Feasible recovery | 3 candidates; effort 5; modeled on-time rate 1.0 |
| Infeasible recovery | 27 of 27 candidates rejected |
| Axiom constraints | Budget and bounded worst-case violations rejected |
| Cyclic graph | Rejected |

The experiment used AtlasPay, PAY-101 disrupted by eight days, seed 42, 500 iterations, deadline 15 days and a 10-point budget unless explicitly overridden. The infeasible case used three disrupted components, deadline one day and zero budget. These are modeled values, not measured real delivery performance.

### Mocked decision resolver

| Check | Observed |
| --- | --- |
| Unauthenticated context | Blocked, zero mock writes |
| Missing confirmation | Blocked, zero mock writes |
| Synthetic source | Blocked, zero mock writes |
| Truncated graph | Blocked, zero mock writes |
| Omitted links | Blocked, zero mock writes |
| Changed snapshot | Blocked, zero mock writes |
| Wrong owner | Mocked validator rejected; zero mock writes |
| Duplicate claim | Mocked claim rejected; zero mock writes |
| Invalid issue type | Blocked, zero mock writes |
| Approved request | One mock write; executing → executed |
| API failure | One attempted mock write; reconciliation_required |

Jira, storage, snapshot and decision validation collaborators were test doubles in this group. These checks establish resolver control-flow behavior under the supplied doubles; they do not independently establish KVS atomicity, ownership enforcement in the real validator, actual authorization or successful Jira writes.

## Reproduce

From the repository root, with Node.js 24:

```sh
node --test tests/independent/source-verification.test.mjs
```

The [reproduction harness](../tests/independent/source-verification.test.mjs) imports the standalone engines and injects explicit doubles into the decision resolver. It is a reconstruction of the earlier interactive checks, not the original session transcript. Run it against the review branch or a compatible source checkout; the historical result refers specifically to the pinned checkpoint above. No dependencies, API keys or network requests are needed for this harness.

## Evidence boundaries

- The historical review used retrieved source in an isolated JavaScript runtime, not a fresh repository clone or full Node/Forge build.
- Model uncertainty and costs remain illustrative; forecast accuracy was not validated.
- External Forge installation, post-deployment smoke tests, native Rovo acceptance, actual Jira writes and real KVS concurrency remain separate release gates.
- No competition scores, rankings or award predictions are evidence of functionality.

See also [release testing](TESTING.md), [security](SECURITY.md) and [algorithm assumptions](ALGORITHMS.md).
