<div align="center">

# React Chart Lite

**Lightweight, customizable charts for React.**

[![npm version](https://img.shields.io/npm/v/react-chart-lite)](https://www.npmjs.com/package/react-chart-lite)
[![CI](https://img.shields.io/github/actions/workflow/status/omerfarukgurbuz/react-chart-lite/ci.yml?branch=main&label=CI)](https://github.com/omerfarukgurbuz/react-chart-lite/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/npm/types/react-chart-lite)](https://www.npmjs.com/package/react-chart-lite)

[Live demo](https://omerfarukgurbuz.github.io/react-chart-lite/) · [Run demo locally](examples/demo-vite/README.md) · [Documentation](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/docs/api.md) · [Contributing](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/CONTRIBUTING.md) · [Changelog](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/CHANGELOG.md)

<img src="https://raw.githubusercontent.com/omerfarukgurbuz/react-chart-lite/main/docs/showcase/overview.png" alt="React Chart Lite: grouped columns with a trend line, horizontal bars, donut and radar charts" width="960" />

</div>

React Chart Lite is a TypeScript chart library with no declared runtime dependencies beyond React and React DOM peers. It provides chart components for dashboards and data-rich interfaces, with CSS Modules and configurable styling.

## Charts

<table>
  <tr>
    <td width="50%" align="center"><strong>Vertical bar + line</strong><br/><img src="https://raw.githubusercontent.com/omerfarukgurbuz/react-chart-lite/main/docs/showcase/vertical.png" alt="Grouped vertical bars with a trend line" width="480"/></td>
    <td width="50%" align="center"><strong>Horizontal bar</strong><br/><img src="https://raw.githubusercontent.com/omerfarukgurbuz/react-chart-lite/main/docs/showcase/horizontal.png" alt="Horizontal bars comparing three categories" width="480"/></td>
  </tr>
  <tr>
    <td width="50%" align="center"><strong>Pie / donut</strong><br/><img src="https://raw.githubusercontent.com/omerfarukgurbuz/react-chart-lite/main/docs/showcase/pie.png" alt="Donut chart showing a traffic-source breakdown" width="480"/></td>
    <td width="50%" align="center"><strong>Radar</strong><br/><img src="https://raw.githubusercontent.com/omerfarukgurbuz/react-chart-lite/main/docs/showcase/radar.png" alt="Radar chart comparing two series across five dimensions" width="480"/></td>
  </tr>
</table>

Screenshots are captured from the actual React components in the repository, using the [showcase source](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/examples/demo-vite/src/showcase.tsx). They represent the current source, which may be newer than the published npm package.

## Installation

```sh
npm install react-chart-lite
```

Use `yarn add react-chart-lite` or `pnpm add react-chart-lite` if you prefer.

**Requirements:** matching React and React DOM 18 or 19, and an ESM-capable bundler with CSS Modules support (for example Vite or Next.js). In Next.js App Router, put interactive charts in a client component using `'use client'`.

## Quick start

```tsx
import { VerticalBarChart, type VerticalBarChartProps } from 'react-chart-lite';

const legends: VerticalBarChartProps['legends'] = [
  { id: 'revenue', label: 'Revenue', color: '#2563eb' },
  { id: 'cost', label: 'Cost', color: '#94a3b8' },
  { id: 'target', label: 'Target', color: '#0f766e' },
];

const data: VerticalBarChartProps['data'] = [
  { category: 'Jan', bars: [
    { legendId: 'revenue', value: 120 },
    { legendId: 'cost', value: 75 },
  ] },
  { category: 'Feb', bars: [
    { legendId: 'revenue', value: 165 },
    { legendId: 'cost', value: 90 },
  ] },
  { category: 'Mar', bars: [
    { legendId: 'revenue', value: 145 },
    { legendId: 'cost', value: 80 },
  ] },
];

export default function App() {
  return (
    <VerticalBarChart
      title="Monthly performance"
      data={data}
      legends={legends}
      showLine
      lineSeries={[{ legendId: 'target', values: [130, 150, 160], dashed: true }]}
      showTooltip
    />
  );
}
```

Use the same grouped data with `HorizontalBarChart` for horizontal bars. Pie and radar charts use their own data shapes:

```tsx
import { PieChart, RadarChart } from 'react-chart-lite';

const legends = [
  { id: 'a', label: 'Series A', color: '#2563eb' },
  { id: 'b', label: 'Series B', color: '#0f766e' },
];

export default function App() {
  return (
    <>
      <PieChart
        title="Distribution"
        data={[{ legendId: 'a', value: 65 }, { legendId: 'b', value: 35 }]}
        legends={legends}
        innerRadiusRatio={0.6}
        showTooltip
      />
      <RadarChart
        title="Comparison"
        axes={['Speed', 'Quality', 'Coverage', 'Reliability', 'Usability']}
        series={[
          { legendId: 'a', values: [8, 6, 9, 7, 8] },
          { legendId: 'b', values: [6, 8, 7, 9, 6] },
        ]}
        legends={legends}
        scale={{ min: 0, max: 10, intervals: 5 }}
        showTooltip
      />
    </>
  );
}
```

## Features

- Grouped vertical and horizontal bar charts.
- Optional line-series overlays, configurable scales, grid lines and value labels.
- Pie and donut charts with custom label formatting.
- Radar charts with multiple series, axis labels and configurable fill opacity.
- TypeScript props, legends, tooltips, bar click handlers and supported keyboard interactions.
- CSS custom properties, per-part classes and unstyled options.

## Documentation

| Component | Reference |
| --- | --- |
| `VerticalBarChart` | [Props and line overlays](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/docs/api.md#verticalbarchart) |
| `HorizontalBarChart` | [Props and grouped data](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/docs/api.md#horizontalbarchart) |
| `PieChart` | [Props and label formatting](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/docs/api.md#piechart) |
| `RadarChart` | [Props and axes](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/docs/api.md#radarchart) |

For CSS variables, class overrides and shared types, see the [API and styling reference](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/docs/api.md).

Charts are intended for finite numeric data. Supply a valid scale with `max > min` and a positive integer `intervals` when overriding automatic scaling. Bar charts support signed values and use a zero baseline clamped to the configured domain. Optional stable datum IDs preserve element identity when data is reordered. Provide a text or table alternative where a chart conveys essential information, and verify contrast and accessibility in your application.

## Development

Use Node.js 22 or 24 and Yarn Classic 1.22.22.

```sh
git clone https://github.com/omerfarukgurbuz/react-chart-lite.git
cd react-chart-lite
yarn install --frozen-lockfile
npm run setup:test
npm run check
```

Run the development gallery:

```sh
npm run setup:examples
npm run dev:example:local
```

For package-mode testing, `npm run dev:example:package` uses the installed npm package. See [CONTRIBUTING.md](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/CONTRIBUTING.md) and [the showcase guide](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/docs/showcase/README.md).

## Contributing

Contributions are welcome. Start with [open issues](https://github.com/omerfarukgurbuz/react-chart-lite/issues), discuss larger API changes before implementing them, and submit a pull request from a fork. Run the checks and add regression tests where appropriate.

[Contribution guide](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/CONTRIBUTING.md) · [Code of conduct](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/CODE_OF_CONDUCT.md) · [Security policy](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/SECURITY.md) · [Release guide](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/RELEASING.md)

## License

[MIT](https://github.com/omerfarukgurbuz/react-chart-lite/blob/main/LICENSE).
