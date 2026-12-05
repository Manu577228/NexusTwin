# Security / 09

The application requests read:jira-work, write:jira-work and storage:app. Live Jira requests use user authorization. Decision records are owner-scoped, evidence is fingerprinted, and writes require explicit confirmation and a matching current snapshot. Synthetic plans are blocked from live execution. A claim key is intended to prevent duplicate execution; ambiguous write outcomes require reconciliation.

Rovo is instructed to treat work-item text as untrusted, not invent metrics and never approve or execute. Prompt instructions are not a complete security boundary. Verify actual authorization and prompt-injection behavior in a test tenant.

At the 5 December 2026 checkpoint, root and active frontend npm audits reported zero findings. The legacy starter frontend was not included. Scoped overrides upgrade glob/minimatch beyond the original Forge manifest range; unit/build/lint checks passed, but runtime coverage is incomplete. A clean scanner result is not proof of security.

Report vulnerabilities privately to the repository owner. Do not include tokens, private issue content or customer data in public reports. Retention, revocation effects, cross-tenant tests and recovery reconciliation remain release work.
