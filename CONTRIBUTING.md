# Contributing to React Chart Lite

Contributions are welcome: bug fixes, tests, documentation, accessibility improvements and chart enhancements. Read our [Code of Conduct](CODE_OF_CONDUCT.md) before participating.

## Local setup

Use Node.js 22 or 24, Yarn Classic 1.22.22, and npm (bundled with Node.js).

1. Fork the repository and clone your fork.
2. Create a branch from `main`.

```bash
git clone https://github.com/YOUR-USERNAME/react-chart-lite.git
cd react-chart-lite
git switch -c fix/my-change
yarn install --frozen-lockfile
npm run setup:test
npm run check
```

Yarn installs the locked development tooling. The separate test setup installs React, React DOM and jsdom without changing the manifest or lockfile; those test-runtime transitive dependencies are not locked yet. The CI matrix also checks React 18.3.1.

For visual development:

```bash
npm run setup:examples
npm run dev:example:local
```

The local demo reads `src/`; `npm run dev:example:package` instead uses the demo's installed npm version. See the [demo guide](examples/demo-vite/README.md) for production builds and previews.

## Repository layout

- `src/components/ui/`: chart components and shared primitives
- `src/hooks/`: reusable hooks
- `src/utils/`: geometry, scales and class helpers
- `src/index.ts`: public exports
- `tests/`: Vitest regression tests
- `examples/demo-vite/`: interactive development demo
- `scripts/`: build and package checks

## Working on changes

- Search existing issues before opening a new one. For larger features or breaking changes, discuss the API first.
- Keep changes focused and preserve existing behavior unless intentionally proposing a breaking change.
- Use TypeScript, CSS Modules and existing conventions; avoid unnecessary runtime dependencies.
- Include tests for edge cases, empty data and regressions. For visual changes, check responsive behavior, keyboard interaction and accessible names.
- Update the README and the Unreleased section of the changelog if relevant.
- Run `npm run check` before submitting. Use `npm run test:watch` for iteration.

Submit a pull request to `main` with a clear description, relevant issue links, verification steps and screenshots for visual changes. Conventional commit prefixes such as `fix:`, `feat:` and `docs:` are encouraged.

For vulnerability reports, follow [SECURITY.md](SECURITY.md) rather than opening public issues. Maintainers should follow [RELEASING.md](RELEASING.md) when publishing.

By contributing, you agree that contributions are licensed under the project's [MIT License](LICENSE).
