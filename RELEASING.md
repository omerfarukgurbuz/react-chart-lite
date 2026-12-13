# Release process

Maintainers only. Do not publish from contributor branches or fork workflows.

1. Merge reviewed changes and verify CI on `main`.
2. Check the currently published version with `npm view react-chart-lite version`. Choose a new SemVer version and update the changelog.
3. Prepare a clean checkout using Node.js 24 and Yarn Classic 1.22.22.

```bash
yarn install --frozen-lockfile
npm run setup:test
npm run check
npm pack --dry-run
```

4. Bump the version using `npm version patch` (or `minor` / `major`). Review the resulting commit and tag.
5. Use one of two explicit triggers: push a matching version tag after merging the release commit, or update `.github/release-request.json` with the new version, expected current npm latest version and `"mode": "publish"` in the release PR. Remove any previous recovery fields. Merging the latter into main triggers the release, verifies the registry and package version, runs checks, publishes, verifies the published version, and creates the matching tag. Do not use both triggers for the same release. Normal main changes do not trigger publication.
6. Verify the npm version and install it in a clean consumer app. Create GitHub release notes from the changelog.

Publishing uses [npm Trusted Publishing (OIDC)](https://docs.npmjs.com/trusted-publishers/), with no long-lived npm publish token. In the npm package settings authorize GitHub owner `omerfarukgurbuz`, repository `react-chart-lite`, workflow `release.yml`, and leave the environment blank unless the workflow is configured to use one. Permit direct publishing. The publish job runs on a GitHub-hosted runner with `id-token: write`, Node.js 24, npm 11.5.1 or newer, and provenance enabled. Keep the npm package publishing policy set to require 2FA and disallow bypass tokens. The separate tag job does not have OIDC permission. The publish job intentionally avoids the setup-node registry-url option: it can generate an npmrc containing an unresolved NODE_AUTH_TOKEN placeholder, which Yarn Classic rejects. npm publish uses the explicit public registry URL and obtains OIDC credentials directly.

If publishing fails, inspect the workflow and check whether the version already exists on npm before retrying. Do not overwrite an existing published version. If a previous attempt failed before publication, retry only after confirming the version is absent from the registry. Publication, registry verification and tagging are separate jobs. If verification or tagging fails after a successful publish, rerun only failed jobs, not the successful publish job. For recovery from an older run, set the release request mode to `verify-only`, with the version, original published commit SHA and tarball SHA-1 (`expectedShasum`) from the successful npm publish log. This skips publishing, verifies registry identity and latest, then tags the original commit. Registry processing can take several minutes; verification polls for up to 12 minutes.
