# Model boundaries / 11

- Single-project graph, 100-issue cap, only recognized blocking links, omitted endpoints reported. Project key is a proxy for team in live data.
- Jira remaining estimates are used where valid (eight work hours per modeled day); missing or invalid values use the three-day illustrative default. Duration uncertainty and effort points remain illustrative; no historical calibration, resource contention or real-world failure likelihood.
- Cyclic graphs are rejected for simulation. BlackSwan is bounded to singles/pairs; recovery enumerates three levels for up to three roots.
- Snapshot fingerprint is not an immutable version history; decision digest is not a signature. New v2 decisions use unrounded worst-case evidence; legacy strict decisions must be recomputed.
- Rovo and live execution need tenant acceptance. Human approval is mandatory; no autonomous changes to production systems.
- OpenAPI comparison covers selected rules, not arbitrary reference resolution or full compatibility.
- Documentation GIFs are illustrations. Recorded product screenshots are available in the [README gallery](../PROJECT_GUIDE.md#product-screenshots); independent external installation remains unverified.
