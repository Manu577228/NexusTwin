# Live Jira / observed evidence

![Ingestion](assets/atlas/04-ingestion.svg)

The adapter requests accessible Jira work items as the user, paginates to a 100-item cap and normalizes blocking links. See [client](../src/integrations/jira/JiraClient.js) and [adapter](../src/integrations/jira/JiraGraphAdapter.js).

| Developer-confirmed experiment | FAC | NEXUS |
| --- | ---: | ---: |
| Loaded items | 100 | 4 |
| Detected blocking links | 0 | 2 |
| Single and paired scenarios | 5,050 | 10 |
| Maximum reach | 2% | 100% |

For n nodes, scenarios = n(n+1)/2. FAC was truncated, and paired failures reach only the roots in the loaded graph. NEXUS had one root reaching three of four components including itself; a pair reached all four. Live simulation and decision persistence were confirmed by the developer. These observations are not independent benchmarks or write-path acceptance.
