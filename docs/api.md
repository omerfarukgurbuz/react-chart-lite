# API reference

## Data identity and numeric domains

- Supply a unique optional `id` for each bar category, bar (within its category), line series, pie slice or radar series when the data can be reordered. Without an ID, the chart derives identity from the category label or legend ID; identical fallback labels use occurrence order.
- Bar charts include positive and negative finite values in their automatic domain and draw from a zero baseline clamped to the configured scale. Explicit scales may clip out-of-domain values.
- Scale intervals are normalized to an integer from 1 to 100. Non-finite or invalid scale bounds are normalized to a finite increasing domain.
- Pie padding adapts to small positive slices; non-positive and non-finite values do not generate slices. Missing or non-finite line and radar values do not generate invented zero-valued points.
- `unstyled` omits default component CSS classes, including shared headers, legends and grids; consumers are responsible for custom layout and styles.


### HorizontalBarChart

A horizontal bar chart component for comparing values across categories.

**Props:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `data` | `ReadonlyArray<{ id?: string; category: string; bars: ReadonlyArray<ChartBar> }>` | **required** | Chart data with categories and bars |
| `legends` | `ReadonlyArray<ChartLegendItem>` | **required** | Color and label definitions |
| `title` | `string` | `undefined` | Chart title |
| `subtitle` | `string` | `undefined` | Chart subtitle |
| `iconSrc` | `string` | `undefined` | Icon URL (44x44px) |
| `scale` | `ChartScale` | *auto-calculated* | X-axis scale configuration |
| `showLegend` | `boolean` | `true` | Display legend |
| `barHeight` | `number` | `30` | Individual bar height in pixels |
| `barSpacing` | `number` | `2` | Space between bars in same category |
| `categorySpacing` | `number` | `8` | Space between categories |
| `showGrid` | `boolean` | `true` | Show grid lines |
| `showValueGrid` | `boolean` | `true` | Show value grid lines (vertical) |
| `showBaselineAxis` | `boolean` | `true` | Show baseline axis (bottom) |
| `showLeftAxis` | `boolean` | `true` | Show left axis |
| `gridLineVariant` | `'solid' \| 'dashed' \| 'dotted'` | `'dashed'` | Grid line style |
| `showValues` | `boolean` | `false` | Display values on bars |
| `animated` | `boolean` | `true` | Enable animations |
| `animationDuration` | `number` | `500` | Animation duration in ms |
| `showTooltip` | `boolean` | `false` | Enable interactive tooltips |
| `onBarClick` | `(bar, categoryIndex, barIndex) => void` | `undefined` | Bar click handler |
| `unstyled` | `boolean` | `false` | Disable default styling |
| `classes` | `Partial<{ root: string; container: string; body: string; rows: string; row: string; rowLabel: string; rowBars: string; barWrapper: string; bar: string; barValue: string; tooltip: string }>` | `{}` | Custom CSS classes |

**Type Definitions:**

```typescript
interface ChartDataItem {
  id?: string;
  category: string;
  bars: ChartBar[];
}

interface ChartBar {
  id?: string;
  label?: string;
  value: number;
  legendId: string;
  tooltip?: string;
}

interface ChartLegendItem {
  id: string;
  label: string;
  color: string;
  fillOpacity?: number; // used by Radar only
}

interface ChartScale {
  min: number;
  max: number;
  intervals: number;
  formatter?: (value: number) => string;
}
```

### VerticalBarChart

A vertical bar chart with optional line overlay functionality.

**Props:**

Shares the [bar chart common props](#bar-charts-shared-props) with HorizontalBarChart, but does not accept `barHeight`. Its additional options are:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `chartHeight` | `number` | `368` | Chart height in pixels |
| `showLine` | `boolean` | `false` | Enable line overlay |
| `lineSeries` | `ReadonlyArray<VerticalBarChartLineSeries>` | `[]` | Line series data |
| `lineWidth` | `number` | `2` | Line stroke width |
| `showLinePoints` | `boolean` | `true` | Show points on lines |
| `linePointRadius` | `number` | `4` | Line point radius |
| `showBaselineAxis` | `boolean` | `true` | Show baseline axis (bottom) |
| `showLeftAxis` | `boolean` | `true` | Show left axis |
| `showValueGrid` | `boolean` | `true` | Show value grid lines (horizontal) |
| `showCategoryGrid` | `boolean` | `false` | Show category columns |

**Additional Types:**

```typescript
interface VerticalBarChartLineSeries {
  id?: string;
  values: number[];
  legendId: string;
  dashed?: boolean;
}
```

### PieChart

A pie/donut chart for displaying proportional data.

**Props:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `data` | `ReadonlyArray<PieChartDatum>` | **required** | Pie slice data |
| `legends` | `ChartLegendItem[]` | **required** | Color and label definitions |
| `title` | `string` | `undefined` | Chart title |
| `subtitle` | `string` | `undefined` | Chart subtitle |
| `iconSrc` | `string` | `undefined` | Icon URL (44x44px) |
| `size` | `number` | `360` | Chart size in pixels |
| `innerRadiusRatio` | `number` | `0` | Inner radius ratio (0 = pie, >0 = donut) |
| `padAngle` | `number` | `0` | Gap between slices in degrees |
| `showLabels` | `boolean` | `true` | Show labels on slices |
| `labelFormatter` | `(fraction, value, label) => string` | *default formatter* | Custom label formatter; fraction is between 0 and 1 |
| `showLegend` | `boolean` | `true` | Display legend |
| `showTooltip` | `boolean` | `false` | Enable tooltips |
| `unstyled` | `boolean` | `false` | Disable default styling |
| `classes` | `Partial<{ root: string; container: string; square: string; svg: string; label: string; tooltip: string }>` | `{}` | Custom CSS classes |

**Type Definitions:**

```typescript
interface PieChartDatum {
  id?: string;
  value: number;
  legendId: string;
}
```

### RadarChart

A radar/spider chart for multi-dimensional data visualization.

**Props:**

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `axes` | `ReadonlyArray<string>` | **required** | Axis labels |
| `series` | `ReadonlyArray<RadarChartSeries>` | **required** | Data series |
| `legends` | `ChartLegendItem[]` | **required** | Color, label, and opacity definitions |
| `title` | `string` | `undefined` | Chart title |
| `subtitle` | `string` | `undefined` | Chart subtitle |
| `iconSrc` | `string` | `undefined` | Icon URL (44x44px) |
| `scale` | `RadarChartScale` | *auto-calculated* | Scale configuration |
| `size` | `number` | `360` | Chart size in pixels |
| `showGrid` | `boolean` | `true` | Show concentric grid |
| `showAxes` | `boolean` | `true` | Show axes lines |
| `showAxisLabels` | `boolean` | `true` | Show axis labels |
| `gridLineVariant` | `'solid' \| 'dashed' \| 'dotted'` | `'dashed'` | Grid line style |
| `dotRadius` | `number` | `3` | Data point radius |
| `strokeWidth` | `number` | `2` | Line stroke width |
| `fillOpacity` | `number` | `0.15` | Default fill opacity (overridden by legend's `fillOpacity` when provided) |
| `showLegend` | `boolean` | `true` | Display legend |
| `showTooltip` | `boolean` | `false` | Enable tooltips |
| `unstyled` | `boolean` | `false` | Disable default styling |
| `classes` | `Partial<{ root: string; container: string; svgWrap: string; square: string; svg: string; axisLabel: string; tooltip: string }>` | `{}` | Custom CSS classes |

**Type Definitions:**

```typescript
interface RadarChartSeries {
  id?: string;
  values: number[];
  legendId: string;
}

// Uses shared ChartLegendItem (id, label, color, optional fillOpacity)

interface RadarChartScale {
  min: number;
  max: number;
  intervals: number;
  formatter?: (value: number) => string;
}
```

### Bar Charts: Shared Props

Both `<HorizontalBarChart />` and `<VerticalBarChart />` share a common set of props:

- `legends`, `scale`, `title`, `subtitle`, `iconSrc`, `showLegend`
- `barSpacing`, `categorySpacing`
- `showGrid`, `showValueGrid`, `gridLineVariant`
- `showValues`, `animated`, `animationDuration`
- `showBaselineAxis`, `showLeftAxis`
- `className`, `style`, `id`, `showTooltip`, `unstyled`, `classes`

Notes:
- Axis names are standardized as `showBaselineAxis` (formerly `apsis`) and `showLeftAxis` (formerly `ordinat`).
- Radar and Pie use a unified `size` prop for square viewBox sizing.

---

## Styling & Theming

### CSS Custom Properties

React Chart Lite uses CSS custom properties for easy theming:

```css
:root {
  --rcl-surface-bg: #ffffff;
  --rcl-font-family: ui-sans-serif, system-ui, sans-serif;
  --rcl-text-primary: #0f172a;
  --rcl-text-muted: #64748b;
  --rcl-grid-bottom-color: #e2e8f0;
  --rcl-border-color: #e5e7eb;
  --rcl-tooltip-bg: #111827;
  --rcl-tooltip-text: #f9fafb;
  --rcl-on-primary: #ffffff;
}

/* Dark theme example */
[data-theme="dark"] {
  --rcl-surface-bg: #0f172a;
  --rcl-text-primary: #f8fafc;
  --rcl-text-muted: #94a3b8;
  --rcl-grid-bottom-color: #334155;
  --rcl-border-color: #475569;
  --rcl-tooltip-bg: #f8fafc;
  --rcl-tooltip-text: #0f172a;
}
```

### Unstyled Components

Opt out of many component-level styles and supply your own classes. Shared header, legend and grid primitives may retain their default styles:

```tsx
<VerticalBarChart
  data={data}
  legends={legends}
  unstyled
  classes={{
    root: 'my-chart-root',
    container: 'my-chart-container',
    bar: 'my-chart-bar',
    tooltip: 'my-tooltip'
  }}
/>
```

### CSS Modules Classes

Each component exposes specific class names for granular control:

**HorizontalBarChart:**
- `root`, `container`, `body`, `rows`, `row`, `rowLabel`, `rowBars`, `barWrapper`, `bar`, `barValue`, `tooltip`

**VerticalBarChart:**
- `root`, `container`, `body`, `columns`, `group`, `bar`, `barValue`, `xLabels`, `xLabel`, `lineLayer`, `tooltip`

**PieChart:**
- `root`, `container`, `square`, `svg`, `label`, `tooltip`

**RadarChart:**
- `root`, `container`, `svgWrap`, `square`, `svg`, `axisLabel`, `tooltip`

---
