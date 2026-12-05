# Installation / 03

Use Node.js 24 and a Forge CLI compatible with your exact Node release. The recorded setup used Node 24.13 and CLI 14.2; newer CLI releases may require newer Node patches. Follow [official Forge setup](https://developer.atlassian.com/platform/forge/set-up-forge/). Authenticate locally using approved credentials; do not paste tokens into documentation.

From an authorized checkout of the development branch:

```sh
npm ci
cd static/mission-control
npm ci --include=dev
npm run build
cd ../..
npm test
forge lint
forge deploy
forge install
````

The existing manifest app ID is an owner-controlled registration. If you are not an authorized collaborator, use your own Forge app registration in your checkout before deploying. Choose a development Jira site when prompted. Approve only the requested scopes: read:jira-work, write:jira-work, storage:app. Open Apps → NexusTwin. Existing installations may require an upgrade when permissions change.

## Troubleshooting

- Missing Vite or TypeScript: reinstall frontend dev dependencies with npm ci --include=dev.
- Build succeeds but app fails: check Forge logs and browser console; confirm deployed resource is static/mission-control/build.
- Empty graph: check project access, issue blocking links and coverage warnings.
- Do not use npm audit fix --force indiscriminately; the scoped manifest overrides cross a declared major-version range and must be regression-tested.

Production distribution and external installation have not been verified. Do not treat a development deployment as a public listing.
