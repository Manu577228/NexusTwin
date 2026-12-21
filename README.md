<p align="center"><img src="docs/assets/dossier/hero.svg" width="100%" alt="NexusTwin — organizational resilience intelligence"></p>

<h1 align="center">NexusTwin</h1>
<p align="center"><em>A digital twin for your Jira dependencies.</em></p>
<p align="center"><strong>Understand the blast radius. Rehearse disruption. Compare recovery.</strong></p>

<p align="center">
  <a href="https://youtu.be/9xYdDPa3ROs"><strong>Watch the short demo</strong></a> ·
  <a href="https://drive.google.com/file/d/15OBYOn4xugBcACSt6_7Qph3KrDXsL_uJ/view?usp=drive_link">Full walkthrough</a> ·
  <a href="https://nexustwin-voice-guide.vercel.app/">Meet Nexa</a>
</p>

## The idea

A delayed dependency can affect work far beyond one Jira issue. NexusTwin models directed dependencies so teams can explore downstream exposure, rehearse disruptions and compare recovery options.

## Product view

![NexusTwin Mission Control](docs/assets/screenshots/01-mission-control.jpg)

*Mission Control brings the resilience workflow into one view.*

## Explore the workflow

1. **Map** — Inspect the directed dependency graph.
2. **Assess** — Review structural risk and downstream exposure.
3. **Simulate** — Compare modeled disruption scenarios and timelines.
4. **Evaluate** — Review recovery candidates and constraint results.
5. **Decide** — Inspect proposals before taking action.

![NexusTwin Digital Twin](docs/assets/screenshots/02-digital-twin.jpg)

*Digital Twin visualizes directed dependencies.*

## Built with

Atlassian Forge · Jira · React · TypeScript · Vite · Node.js

Nexa is a separate, read-only voice documentation companion. It does not provide live Jira access.

## Get started

For installation and Forge prerequisites, see [Installation](docs/INSTALLATION.md). For a local frontend preview, use the project’s Node.js 24 runtime.

    npm ci
    cd static/mission-control
    npm ci --include=dev
    npm run dev

For the full walkthrough, screenshots, evidence and limitations, see the [project guide](PROJECT_GUIDE.md) and [limitations](docs/LIMITATIONS.md).

## License

[MIT](LICENSE)
