# Quickstart / from context to evidence

1. Open NexusTwin in Jira and select the synthetic DEMO graph. It contains seven components and nine dependencies.
2. Select Payment API: five downstream components, maximum depth three. BlackSwan evaluates 28 single and paired scenarios.
3. In Simulation Studio run the sample experiment, or select Payment API, 8-day delay, 15-day deadline, budget 10, minimum on-time fraction 90%.
   The seeded 500-iteration sample models mean completion at 12.728 days baseline, 20.481 disrupted, and 12.728 after recovery (7.753 modeled days recovered). These are synthetic results, not measured delivery savings.
4. Inspect Chronos, recovery alternatives and Axiom constraint checks. Save a feasible decision to history if desired.
5. For live analysis enter an accessible Jira project key in Integrations. Review coverage before interpreting reachability.
6. Rovo: ask NexusTwin Intelligence to analyze organizational resilience using demo data.

Synthetic records cannot execute live Jira writes. Live execution is not independently accepted. [Product guide](PRODUCT_GUIDE.md) · [Algorithms](ALGORITHMS.md)
