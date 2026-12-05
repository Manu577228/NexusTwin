# The algorithm atlas


NexusTwin's numerical decisions come from explicit algorithms, not generated AI guesses. The native Rovo interface can explain the resulting evidence but is not required by the graph, simulation or recovery engines.

| Algorithm / technique | What it does in NexusTwin | Implementation |
| --- | --- | --- |
| Graph normalization | From Jira records to directed adjacency sets | [Source](../src/integrations/jira/JiraGraphAdapter.js) |
| Breadth-first search | Follow a disruption through the digital twin | [Source](../src/core/graph/NexusGraph.js) |
| Multi-source BFS | Merge overlapping cascades without double counting | [Source](../src/core/cascade/NexusCascade.js) |
| Kahn topological ordering | Schedule prerequisites before dependents | [Source](../src/core/graph/NexusGraph.js) |
| Directed cycle detection | Recognize unschedulable dependency chains | [Source](../src/core/graph/NexusGraph.js) |
| Combinatorial failure discovery | Enumerate singles and unordered pairs | [Source](../src/core/scenarios/BlackSwan.js) |
| Weighted structural scoring | Turn graph reach into inspectable risk evidence | [Source](../src/core/risk/NexusRisk.js) |
| Linear congruential generator | Reproducible pseudo-random duration factors | [Source](../src/core/simulation/NexusSim.js) |
| DAG finish-time scheduling | Propagate prerequisite completion times | [Source](../src/core/simulation/NexusSim.js) |
| Monte Carlo simulation | Estimate a distribution, not a single date | [Source](../src/core/simulation/NexusSim.js) |
| Matched-seed timeline comparison | Compare alternative outcomes on equal randomness | [Source](../src/core/simulation/Chronos.js) |
| Bounded exhaustive search | Choose the cheapest feasible intervention | [Source](../src/core/optimization/NexusOptimize.js) |
| Constraint filtering | Produce explicit rejection evidence | [Source](../src/core/verification/Axiom.js) |
| Canonical SHA-256 fingerprint | Detect changes in graph evidence | [Source](../src/core/state/NexusState.js) |
| OpenAPI structural comparison | Detect selected contract-breaking changes | [Source](../src/core/contracts/SpecSync.js) |

### Visual guide to every algorithm

<p align="center"><img src="assets/dossier/note.svg" width="100%" alt="Model boundary: verification applies to the assumptions tested."></p>

Read each plate from input to execution trace to result. PAY = Payment API, INF = API Gateway, CHK = Checkout, FRD = Fraud Detection, QA1/QA2 = integration/regression tests, REL = Production Release. Examples are synthetic or explicitly illustrative.

#### 01. Graph normalization — From Jira records to directed adjacency sets

![Graph normalization: A → B once; X omitted; coverage warning.](assets/dossier/atlas/jira-graph.svg)

[Implementation](../src/integrations/jira/JiraGraphAdapter.js)

A and B are fetched; X is outside the result. The adapter registers distinct keys first, then recognizes link types whose outward label is “blocks” and inward label is “is blocked by”. Outward A→B and inward representation on B describe the same directed relationship.

| Input record | Normalized action | Stored edges |
| --- | --- | --- |
| A, outward B | add A→B | A→B |
| B, inward A | add A→B (Set deduplication) | A→B |
| B, outward X | mark omitted B→X | A→B |

**Result:** two nodes, one edge, one omitted dependency. With V distinct nodes and L raw links, expected time O(V+L) using hash maps and sets; storage O(V+E) plus omitted link keys. Live team is the project key proxy. Other link types are ignored.


#### 02. Breadth-first search — Follow a disruption through the digital twin

![Breadth-first search: 5 downstream components; maximum distance 3.](assets/dossier/atlas/bfs.svg)

[View looping schematic animation](assets/dossier/cascade.gif) · [Implementation](../src/core/graph/NexusGraph.js)

For the actual seven-node AtlasPay fixture, PAY blocks CHK and FRD; both can reach QA1, and CHK also reaches QA2. QA1 and QA2 converge on REL. INF is a separate upstream prerequisite, not a downstream dependent of PAY.

| Dequeue | Newly discovered | Queue still waiting | Distance |
| --- | --- | --- | --- |
| PAY | CHK, FRD | CHK, FRD | 1 |
| CHK | QA1, QA2 | FRD, QA1, QA2 | 2 |
| FRD | none (QA1 seen) | QA1, QA2 | — |
| QA1 | REL | QA2, REL | 3 |
| QA2 | none (REL seen) | REL | — |
| REL | none | empty | — |

The visited set prevents duplicates; the indexed queue avoids repeated front removal. **Output:** CHK, FRD, QA1, QA2, REL with distances 1,1,2,2,3. The root is excluded. Time O(V+E), auxiliary space O(V). This is structural reach, not evidence of an actual outage.


#### 03. Multi-source BFS — Merge overlapping cascades without double counting

![Multi-source BFS: 2 roots + 5 affected = 7/7 impacted.](assets/dossier/atlas/multi-bfs.svg)

[View looping schematic animation](assets/dossier/cascade.gif) · [Implementation](../src/core/cascade/NexusCascade.js)

Both Payment API and API Gateway block Checkout and Fraud Detection. Initialize the queue and distance map with both roots at zero, rather than summing two independent blast radii.

| Stage | New distinct vertices | Total visited |
| --- | --- | ---: |
| Initialize | PAY, INF | 2 |
| First layer | CHK, FRD | 4 |
| Second layer | QA1, QA2 | 6 |
| Third layer | REL | 7 |

The independent single-root blast radii are both five, but their sum ten double-counts shared dependents. The multi-source result is five affected nodes, two disrupted roots, seven total impacted, 100% graph impact and maximum depth three. Time O(V+E); the implementation also serializes the graph to obtain its node count and sorts distinct team labels.


#### 04. Kahn topological ordering — Schedule prerequisites before dependents

![Kahn topological ordering: Order: PAY, INF, CHK, FRD, QA2, QA1, REL.](assets/dossier/atlas/kahn.svg)

[View looping schematic animation](assets/dossier/topology.gif) · [Implementation](../src/core/graph/NexusGraph.js)

The actual graph insertion order and outgoing adjacency order determine the emitted order. PAY is followed by INF, then CHK and FRD. CHK visits QA1 then QA2; QA2 reaches zero first. FRD then releases QA1.

| Emitted | Indegree updates | Remaining ready queue |
| --- | --- | --- |
| PAY | CHK 2→1; FRD 2→1 | INF |
| INF | CHK 1→0; FRD 1→0 | CHK, FRD |
| CHK | QA1 2→1; QA2 1→0 | FRD, QA2 |
| FRD | QA1 1→0 | QA2, QA1 |
| QA2 | REL 2→1 | QA1 |
| QA1 | REL 1→0 | REL |
| REL | — | empty |

**Actual order:** PAY, INF, CHK, FRD, QA2, QA1, REL. Valid topological order is not necessarily unique. Time O(V+E), auxiliary space O(V).


#### 05. Directed cycle detection — Recognize unschedulable dependency chains

![Directed cycle detection: Only A emitted; B,C,D unresolved.](assets/dossier/atlas/cycle.svg)

[Implementation](../src/core/graph/NexusGraph.js)

Kahn's algorithm doubles as the cycle detector. In the example A→B→C, C→B and C→D, only A begins with indegree zero. Removing A leaves B with one unmet predecessor. The queue empties before B, C or D can be emitted.

| Node | Final residual indegree | Interpretation |
| --- | ---: | --- |
| A | 0 | emitted |
| B | 1 | on cycle |
| C | 1 | on cycle |
| D | 1 | blocked downstream |

The implementation returns hasCycle=true because emitted count 1 differs from V=4. Unresolved does **not** mean every listed node is itself cyclic. NexusSim refuses to simulate this graph. Time O(V+E).


#### 06. Combinatorial failure discovery — Enumerate singles and unordered pairs

![Combinatorial failure discovery: 28 scenarios; PAY + INF reaches 7/7.](assets/dossier/atlas/blackswan.svg)

[Implementation](../src/core/scenarios/BlackSwan.js)

For n=7, n(n−1)/2=21 unordered pairs; the 7 singles make 28 scenarios. For each, call multi-source cascade. The incremental impact is total impacted minus the stronger constituent single's total impacted.

| Scenario | Total impacted | Increment vs strongest single |
| --- | ---: | ---: |
| PAY | 6 | 0 |
| INF | 6 | 0 |
| PAY + INF | 7 | 1 |
| QA1 + QA2 | 3 | 1 |
| REL | 1 | 0 |

Sort by total impacted descending, root count ascending, incremental impact descending, then ID. The two-root PAY+INF scenario covers all seven. The search is bounded to 100 nodes and one/two failures; it is not a likelihood model. Worst-case traversal O(V²(V+E)); scenario sorting O(S log S), retained evidence can be O(SV).


#### 07. Weighted structural scoring — Turn graph reach into inspectable risk evidence

![Weighted structural scoring: Score 71; critical structural exposure.](assets/dossier/atlas/risk.svg)

[Implementation](../src/core/risk/NexusRisk.js)

The score is round(100 × (0.75 × downstream/max(1,n−1) + 0.25 × direct/max(1,n−1))).

| Node | Downstream | Direct | Rounded score |
| --- | ---: | ---: | ---: |
| PAY | 5 | 2 | 71 |
| INF | 5 | 2 | 71 |
| CHK | 3 | 2 | 46 |
| FRD | 2 | 1 | 29 |
| QA1 | 1 | 1 | 17 |
| QA2 | 1 | 1 | 17 |
| REL | 0 | 0 | 0 |

Thresholds: critical ≥70, high ≥40, medium ≥20, otherwise low. Bottlenecks additionally have at least two incoming edges and at least one outgoing edge. Ranking uses BFS from each vertex: O(V(V+E)+V log V). Not a probability, calibrated risk model or monetary loss forecast.


#### 08. Linear congruential generator — Reproducible pseudo-random duration factors

![Linear congruential generator: Same seed and iteration order produce same draws.](assets/dossier/atlas/lcg.svg)

[Implementation](../src/core/simulation/NexusSim.js)

The recurrence is state = (1664525 × state + 1013904223) mod 2³²; u = state / 2³². JavaScript Math.imul and unsigned right shift implement the wraparound. Duration multiplier is 0.75+0.5u.

| Draw | Unsigned state | u | Duration for 3-day base |
| --- | ---: | ---: | ---: |
| 1 | 1083814273 | 0.252345 | 2.629 |
| 2 | 378494188 | 0.088125 | 2.382 |
| 3 | 2479403867 | 0.577281 | 3.116 |

Each draw uses constant time and state. Same seed plus same graph traversal order yields repeatable output. This is not a cryptographic generator and does not establish empirical uncertainty.


#### 09. DAG finish-time scheduling — Propagate prerequisite completion times

![DAG finish-time scheduling: Baseline 12 days; PAY +8 → 20 days.](assets/dossier/atlas/dag.svg)

[Implementation](../src/core/simulation/NexusSim.js)

For each vertex, start = max(predecessor finish, 0); finish = start + duration + max(0, disruption−reduction). Completion is the maximum finish across the entire graph. The following uses fixed multiplier 1 as a hand-calculated teaching example, not an actual sampled run.

| Node(s) | Baseline finish | PAY delayed by 8 |
| --- | ---: | ---: |
| PAY | 3 | 11 |
| INF | 3 | 3 |
| CHK, FRD | 6 | 14 |
| QA1, QA2 | 9 | 17 |
| REL | 12 | 20 |

Parallel branches use max, not sum. At QA1, both Checkout and Fraud Detection must finish; whichever finishes later sets its start. Time O(V+E) per scheduling pass, auxiliary O(V) for finish times. The model assumes unlimited parallel resources and finish-to-start links.


#### 10. Monte Carlo simulation — Estimate a distribution, not a single date

![Monte Carlo simulation: Baseline vs disrupted vs mitigated distributions.](assets/dossier/atlas/monte-carlo.svg)

[View looping schematic animation](assets/dossier/simulation.gif) · [Implementation](../src/core/simulation/NexusSim.js)

The code generates I samples (default 500, allowed 1–2000), sorts them, and selects nearest-rank percentiles: index ceil(pI)−1. For 500 trials, P50/P90/P95 use indices 249/449/474. The modeled on-time fraction is count(T≤deadline)/I.

A small invented five-sample teaching set [11,12,13,15,17] gives P50=13, P90=17, P95=17 and four of five on time at deadline 15. The actual engine uses the seeded uniform multiplier and DAG scheduling.

Time O(I(V+E)+I log I), space O(I+V+E) including cached predecessors and sample array. Worst-case evaluation uses all multipliers 1.25, not the maximum sampled trial. These are not calibrated confidence intervals.


#### 11. Matched-seed timeline comparison — Compare alternative outcomes on equal randomness

![Matched-seed timeline comparison: Recovered plan compared with disrupted baseline.](assets/dossier/atlas/chronos.svg)

[Implementation](../src/core/simulation/Chronos.js)

Chronos calls the same simulator three times. Baseline removes disruptions and reductions; disrupted removes only reductions; recovered uses supplied options. Identical random streams make the comparison controlled when traversal order is unchanged.

| Timeline | Disruption | Reduction |
| --- | ---: | ---: |
| Baseline | 0 | 0 |
| Disrupted | 8 | 0 |
| Fully recovered | 8 | 8 |

The fully recovered timeline matches baseline because residual delay is zero. Improvement = disrupted mean − recovered mean; probability gain = recovered on-time fraction − disrupted on-time fraction. Three calls have the same asymptotic complexity as one. If no feasible recovery exists, the UI should not interpret an unchanged disrupted timeline as a successful recovery.


#### 12. Bounded exhaustive search — Choose the cheapest feasible intervention

![Bounded exhaustive search: 3 candidates for one root; up to 27 for three.](assets/dossier/atlas/optimizer.svg)

[View looping schematic animation](assets/dossier/optimization.gif) · [Implementation](../src/core/optimization/NexusOptimize.js)

For each of k disrupted components choose one of {0%,50%,100%} reduction at illustrative effort {0,2,5}. Enumerate the Cartesian product recursively, simulate each candidate, sort by cost then mean, and select the first candidate satisfying Axiom.

| Roots | Search space |
| ---: | ---: |
| 1 | 3 |
| 2 | 9 |
| 3 | 27 |

The selected candidate is optimal only within this finite candidate space and encoded model. In the eight-day example the reductions are 0,4,8 days. The exact numerical replay is shown below. Time O(3^k × simulation cost + 3^k log(3^k)); the implementation retains all candidate distributions. It is not CEGIS or a general mathematical optimization solver.


#### 13. Constraint filtering — Produce explicit rejection evidence

![Constraint filtering: Failed checks return actual value and limit.](assets/dossier/atlas/axiom.svg)

[Implementation](../src/core/verification/Axiom.js)

Axiom checks each encoded condition independently; it rejects malformed inputs. Example candidate: cost=2, modeled on-time fraction=0.016, worst case=19 days. With budget 10, threshold 0.90, deadline 15, and worst-case check enabled:

| Rule | Actual | Limit | Result |
| --- | ---: | ---: | --- |
| RECOVERY_BUDGET | 2 | ≤10 | pass |
| MODEL_DEADLINE_PROBABILITY | 0.016 | ≥0.90 | fail |
| BOUNDED_WORST_CASE_DEADLINE | 19 | ≤15 | fail |

The output contains violated rule, actual, limit and message. Cost/probability checks always apply; the worst-case check is optional. Constant number of constraints, O(1) time. This is validation of simulation evidence, not formal proof of real-world delivery; rounded worst-case values can matter near a boundary.


#### 14. Canonical SHA-256 fingerprint — Detect changes in graph evidence

![Canonical SHA-256 fingerprint: Same canonical content → same fingerprint.](assets/dossier/atlas/hash.svg)

[Implementation](../src/core/state/NexusState.js)

Suppose one graph inserts B before A, and another inserts A before B. Both have the same node metadata, source and A→B edge. Sorting top-level node properties, nodes and edges produces the same JSON content; SHA-256 therefore yields the same 64-hex-digit identifier. Changing the label, edge, source or another included field changes the hashed input. Creation timestamp is outside the hashed content.

Sorting costs O(V log V+E log E) for bounded node properties, plus serialization and hashing linear in byte length. This is a fingerprint, not a signature, immutable event history, or protection against an adversary able to rewrite both evidence and digest. Simulation draw assignment can still depend on graph insertion order.


#### 15. OpenAPI structural comparison — Detect selected contract-breaking changes

![OpenAPI structural comparison: After: merchantId required → breaking.](assets/dossier/atlas/contracts.svg)

[View looping schematic animation](assets/dossier/contracts.gif) · [Implementation](../src/core/contracts/SpecSync.js)

SpecSync validates OpenAPI 3.0/3.1 JSON and indexes operations. Path-level parameters are concatenated before operation-level parameters, so later entries win for matching in:name.

| Change | Rule | Severity |
| --- | --- | --- |
| GET /payments removed | ENDPOINT_REMOVED | breaking |
| query:merchantId becomes required | REQUIRED_PARAMETER | breaking |
| query:merchantId string→integer | PARAMETER_TYPE_CHANGED | breaking |
| Request body newly mandatory | REQUEST_BODY_REQUIRED | breaking |
| Documented response 404 removed | RESPONSE_REMOVED | potential |
| Request media application/json removed | REQUEST_MEDIA_REMOVED | breaking |
| POST /refunds added | ENDPOINT_ADDED | compatible |

Expected linear traversal in operation/parameter/response/media records under map lookups. Nested schemas, references and full semantic compatibility are outside scope; no detected breaking changes does not prove compatibility.

### Reproducible experiment — AtlasPay, seed 42

Actual fixture insertion order, Kahn traversal PAY, INF, CHK, FRD, QA2, QA1, REL. 500 trials, default 3-day durations, 15-day deadline, 8-day disruption on PAY, budget 10 and minimum modeled on-time fraction 90%. Values independently calculated from the source recurrence and schedule, not measured production outcomes.

| Timeline / strategy | Effort | Mean days | P50 | P90 | P95 | On time | Bounded worst |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Baseline | 0 | 12.726 | 12.733 | 13.766 | 13.951 | 500/500 | 15 |
| No intervention | 0 | 20.496 | 20.469 | 21.580 | 21.844 | 0/500 | 23 |
| Partial mitigation | 2 | 16.496 | 16.469 | 17.580 | 17.844 | 8/500 | 19 |
| Full mitigation | 5 | 12.726 | 12.733 | 13.766 | 13.951 | 500/500 | 15 |

Reproduce directly against the actual engines from the root:

```sh
node --input-type=module <<'JS'
import {createAtlasPayGraph} from './src/core/scenarios/atlaspay.js';
import {optimizeRecovery} from './src/core/optimization/NexusOptimize.js';
import {compareTimelines} from './src/core/simulation/Chronos.js';
const graph = createAtlasPayGraph();
const options = {disruptions:{'PAY-101':8},deadline:15,
 maxCost:10,minProbability:0.9,seed:42,iterations:500};
const result = optimizeRecovery(graph, options);
const timelines = compareTimelines(graph, {...options,
 reductions:result.best?.reductions ?? {}});
for (const [name,s] of Object.entries(timelines)) {
 if (s.distribution) console.log(name,s.mean,s.p90,s.onTimeProbability);
}
console.log(result.evaluatedCandidates,result.counterexamples,result.best?.cost);
JS
```

### Algorithm boundaries

The graph is capped to a single Jira project; BlackSwan evaluates singles and pairs, and recovery searches at most 27 strategies. The graph layout is delegated to ELK layered layout with React Flow rendering; it does not determine risk or simulation results. Every numerical claim is tied to a model or teaching example.

[Full algorithm atlas](ALGORITHMS.md) · [Model boundaries](LIMITATIONS.md)

