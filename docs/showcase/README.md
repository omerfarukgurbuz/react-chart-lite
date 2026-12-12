# Screenshot showcase

The PNG files here are browser captures of the actual components in [showcase.tsx](../../examples/demo-vite/src/showcase.tsx), not mockups. The screenshot script uses Chromium via Playwright and a fixed viewport at 2x pixel density.

To regenerate locally, install the demo dependencies, install Playwright in a temporary location or as a no-save development tool, and install Chromium:

```sh
yarn install --frozen-lockfile
npm run setup:test
npm run setup:examples
npm install --no-save --package-lock=false playwright
npx playwright install chromium
npm run dev:example:local
```

In another terminal at the repository root:

```sh
node scripts/capture-showcase.cjs
```

The default page is `http://localhost:5173/showcase.html`. Set `SHOWCASE_URL` if Vite uses a different address. Commit the resulting PNG files when updating the README gallery.
