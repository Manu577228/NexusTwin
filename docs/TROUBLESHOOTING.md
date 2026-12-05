# Field manual / diagnostics

| Symptom | Check before changing code |
| --- | --- |
| Skeleton loader / 20-second iframe handshake timeout | Confirm correct site/environment; inspect iframe document and JavaScript requests in browser Network. Stop Forge tunnel cleanly. A stale tunnel was suspected in the recorded incident; root cause was not conclusively established. |
| Invalid key | Enter the Jira project key, not an API token, issue identifier or URL. |
| Empty graph | Check Jira JQL `project IS NOT EMPTY ORDER BY key ASC`, then query the actual key. Check access and existing items. |
| No arrows | Check detected blocking-link count. Description text does not create Jira links. If count is positive inspect graph layout. |
| Truncation | First 100 work items only; missing endpoints and incomplete graph constrain interpretation. |
| Rovo unavailable | Check site entitlement and agent availability; use deterministic workspaces independently. |
| Infeasible recovery | Review deadline, effort and probability constraints, not merely the selected strategy. |
| Execution blocked | Confirm live source, owner, pending status, explicit approval, complete graph, matching snapshot, nonzero intervention and valid issue type ID. |
| Ambiguous write | Reconcile in Jira before further execution. Do not blindly repeat the request. |

Do not decommission the site or force dependency upgrades merely because a browser warning appears. [Installation](INSTALLATION.md) · [Security](SECURITY.md)
