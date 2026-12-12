# Release process

Maintainers only. Do not publish from contributor branches or fork workflows.

1. Merge reviewed changes and verify CI on `main`.
2. Check the currently published version with `npm view react-chart-lite version`. Choose a new SemVer version and update the changelog.
3. Prepare a clean checkout using Node.js 22 and Yarn Classic 1.22.22.

```bash
yarn install --frozen-lockfile
npm run setup:test
npm run check
npm pack --dry-run
```

4. Bump the version using `npm version patch` (or `minor` / `major`). Review the resulting commit and tag.
5. Use one of two explicit triggers: push a matching version tag after merging the release commit, or update `.github/release-request.json` with the new version and the expected current npm latest version in the release PR. Merging the latter into main triggers the release, verifies the registry and package version, runs checks, publishes, verifies the published version, and creates the matching tag. Do not use both triggers for the same release. Normal main changes do not trigger publication.
6. Verify the npm version and install it in a clean consumer app. Create GitHub release notes from the changelog.

Publishing requires an npm credential with permission to publish this package. The current workflow expects the repository's `NPM_TOKEN` secret; never paste credentials into code or logs. Verify the credential and npm publishing policy before tagging. npm trusted publishing can be configured separately after verifying package ownership and workflow identity.

If publishing fails, inspect the workflow and check whether the version already exists on npm before retrying. Do not overwrite an existing published version.
