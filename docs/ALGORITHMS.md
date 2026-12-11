# Algorithmic engineering / 06

## Graph and cascade

![Color-coded dependency propagation](assets/dossier/cascade.svg)

[Original animated cascade](assets/dossier/cascade.gif)

Adjacency sets track outgoing dependents and incoming prerequisites. Multi-source BFS starts with all disruption roots, deduplicates visited nodes and reports shortest-hop reach. Time O(V+E), auxiliary space O(V). AtlasPay has seven nodes and nine edges; PAY-101 reaches five other nodes in three hops.

## Topology and BlackSwan

[Original animated topology trace](assets/dossier/topology.gif) · [Vector scheduling plate](assets/atlas/06-simulation.svg)

Kahn ordering starts with indegree zero. If fewer than V vertices are emitted, unresolved vertices include cycles and possibly downstream nodes. Time O(V+E), space O(V). BlackSwan enumerates V singles and V(V−1)/2 pairs (28 total for seven nodes); each cascade is O(V+E), so worst-case traversal time O(V²(V+E)), plus sorting and retained evidence.

## Structural risk

Score = round(100 × (0.75 × downstream/max(1,V−1) + 0.25 × direct/max(1,V−1))). Thresholds: 70 critical, 40 high, 20 medium. It is a structural heuristic, not a failure probability. Traversing from each vertex costs O(V(V+E)) before sorting.

## Seeded simulation

![Seeded simulation vector](assets/atlas/06-simulation.svg)

[Original Monte Carlo animation](assets/dossier/simulation.gif)

LCG state = (1664525 × state + 1013904223) mod 2³². Default base duration is three days; sample multiplier is uniform in [0.75,1.25). Start = maximum predecessor finish (zero if none); finish = start + base × multiplier + max(0, disruption − mitigation). Completion = maximum finish. For I samples: O(I(V+E)+I log I), plus graph setup. Nearest-rank percentiles and empirical fraction of samples on time are reported. Chronos compares baseline, disrupted and recovered runs using the same seed. The bounded worst case uses multiplier 1.25. Unlimited parallel capacity and no calibration are explicit assumptions.

## Recovery and verification

![Recovery search vector](assets/atlas/07-optimization.svg)

[Original recovery animation](assets/dossier/optimization.gif)

For k=1..3 disrupted components, enumerate 3^k combinations: no mitigation (0 points), half (2), full (5). Each uses the same seed and iterations. Sort by effort then modeled mean; accept the first candidate passing budget, minimum modeled on-time fraction and optional worst-case deadline. Rejected preceding candidates carry violations. Complexity O(3^k × simulation cost + 3^k log 3^k). Not a general solver or counterexample-guided synthesis. The v2 model retains the unrounded bounded worst-case duration for constraint checking and assigns seeded random draws by sorted component ID so equivalent snapshots reproduce the same results.

## Fingerprinting and contract comparison

[Original contract comparison animation](assets/dossier/contracts.gif)

Canonical node/edge ordering and SHA-256 provide a content fingerprint, not authentication. SpecSync compares selected OpenAPI operations, parameter requirements/types, request body requirements/media and documented responses. It does not resolve arbitrary references or prove schema compatibility.

All illustrations are conceptual traces. Source: [core](../src/core/); evidence: [tests](../tests/unit/).

## Live duration evidence (v2)

When Jira returns a valid remaining estimate, convert seconds into modeled workdays using an explicit eight-hour day. Missing, invalid or out-of-range estimates fall back to three illustrative days; valid zero is retained. Optimization and all three Chronos timelines share the same duration map. The result reports estimate coverage, and new decision records persist model version, seed, sample count, deadline, disruption, mitigation and duration inputs. These are planning estimates, not historical calibration or a resource-capacity model. Existing strict decisions without v2 precision evidence require a fresh experiment.
