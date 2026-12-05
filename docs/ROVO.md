# Native Rovo / calculated evidence

![Rovo architecture](assets/atlas/09-rovo.svg)

The [manifest](../manifest.yml) registers NexusTwin Intelligence and its GET action `analyze-organization`, taking a required projectKey string. The [agent implementation](../src/integrations/rovo/NexusAgent.js) computes structural risk and disruption scenarios from synthetic DEMO or user-authorized Jira data. Prompt instructions require evidence source and coverage disclosure, disallow invented scores and treat retrieved text as untrusted. They are not a complete security boundary.

Try: “Analyze organizational resilience using demo data.” The developer previously confirmed native Rovo operation on the demo site. No fabricated transcript is supplied. The agent is not authorized to approve or execute recovery; use Execution Center for explicit human approval.
