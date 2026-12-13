# React Chart Lite demo

[Open the live demo](https://omerfarukgurbuz.github.io/react-chart-lite/).

Interactive examples of bar, pie, donut, radar and line-overlay charts. Use Node.js 22 or 24 and Yarn Classic 1.22.22. From the repository root:

```bash
yarn install --frozen-lockfile
npm run setup:examples
npm run dev:example:package
```

For local library development, run `npm run dev:example:local` instead.

## Production preview

```bash
npm run build:examples
npm run preview:examples
```

The default build uses the pinned npm package version declared in the demo package.json (currently 2.1.0). To bundle local source, run `npx cross-env RCL_LOCAL=1 npm run build:examples`. The static output is `examples/demo-vite/dist/`; Vite uses relative asset URLs.

## GitHub Pages

The public gallery is served from the root of the separate `gh-pages` branch. After reviewing a production build, replace its static assets in a separate checkout, preserve LICENSE and .nojekyll, commit and push, then verify the Pages deployment. Source PRs do not automatically publish the gallery.

The **Prepare demo deployment** workflow builds the npm-package demo on `main` and stages a commit on `pages-build`, based on the current `gh-pages` branch. The workflow verifies the actual installed version and exercises the production bundle in Chromium before staging. After verifying the workflow, promote that commit to `gh-pages` with a fast-forward push using an authenticated maintainer account. This preserves the existing branch-based Pages configuration. The staging branch is not the live site.
