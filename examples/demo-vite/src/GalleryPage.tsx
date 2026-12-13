import { lazy, Suspense, useState, type ReactNode } from 'react'
import {
  VerticalBarChart, HorizontalBarChart, PieChart, RadarChart,
  type VerticalBarChartProps, type HorizontalBarChartProps,
} from 'react-chart-lite'
import './App.css'

const AdvancedGallery = lazy(() => import('./App'))
const installCommand = 'npm install react-chart-lite'
const version = '2.1.0'
const repository = 'https://github.com/omerfarukgurbuz/react-chart-lite'
const blue = '#4f46e5'
const teal = '#0d9488'
const amber = '#d97706'
const slate = '#64748b'

const revenue: VerticalBarChartProps = {
  data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((category, i) => ({
    category,
    bars: [
      { legendId: 'revenue', value: [120, 165, 145, 190, 175, 220][i] },
      { legendId: 'cost', value: [75, 90, 80, 110, 95, 120][i] },
    ],
  })),
  legends: [
    { id: 'revenue', label: 'Revenue', color: blue },
    { id: 'cost', label: 'Cost', color: teal },
    { id: 'target', label: 'Target', color: slate },
  ],
  showLine: true,
  lineSeries: [{ legendId: 'target', values: [130, 150, 165, 185, 200, 215], dashed: true }],
  chartHeight: 224,
  scale: { min: 0, max: 250, intervals: 5 },
  gridLineVariant: 'dashed',
  animated: false,
  showTooltip: true,
}

const channels: HorizontalBarChartProps = {
  data: ['Search', 'Direct', 'Referral', 'Social'].map((category, i) => ({
    category, bars: [{ legendId: 'visits', value: [78, 56, 39, 24][i] }],
  })),
  legends: [{ id: 'visits', label: 'Visits (k)', color: blue }],
  barHeight: 26,
  categorySpacing: 14,
  scale: { min: 0, max: 100, intervals: 5 },
  showValues: true,
  showTooltip: true,
  animated: false,
}
const traffic = {
  data: [
    { legendId: 'search', value: 45 },
    { legendId: 'direct', value: 28 },
    { legendId: 'referral', value: 17 },
    { legendId: 'social', value: 10 },
  ],
  legends: [
    { id: 'search', label: 'Search', color: blue },
    { id: 'direct', label: 'Direct', color: teal },
    { id: 'referral', label: 'Referral', color: amber },
    { id: 'social', label: 'Social', color: slate },
  ],
  size: 240,
  showTooltip: true,
}
const donut = { ...traffic, innerRadiusRatio: 0.68, padAngle: 2, showLabels: false }
const radar = {
  axes: ['Speed', 'Quality', 'Coverage', 'Stability', 'Usability'],
  legends: [
    { id: 'current', label: 'Current', color: blue, fillOpacity: 0.14 },
    { id: 'target', label: 'Target', color: teal, fillOpacity: 0.1 },
  ],
  series: [
    { legendId: 'current', values: [8, 6, 7, 8, 6] },
    { legendId: 'target', values: [9, 9, 8, 9, 8] },
  ],
  size: 260,
  scale: { min: 0, max: 10, intervals: 5 },
  showTooltip: true,
}
const trend: VerticalBarChartProps = {
  data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map(category => ({ category, bars: [] })),
  legends: [
    { id: 'active', label: 'Active users', color: blue },
    { id: 'returning', label: 'Returning users', color: teal },
  ],
  showLine: true,
  lineSeries: [
    { legendId: 'active', values: [32, 46, 42, 65, 72, 85] },
    { legendId: 'returning', values: [20, 26, 30, 38, 46, 55], dashed: true },
  ],
  chartHeight: 224,
  scale: { min: 0, max: 100, intervals: 5 },
  animated: false,
  showTooltip: true,
}

const orders: VerticalBarChartProps = {
  data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((category, i) => ({
    category, bars: [{ legendId: 'orders', value: [28, 42, 35, 58, 72, 64, 49][i] }],
  })),
  legends: [{ id: 'orders', label: 'Orders', color: blue }],
  showValues: true, showLegend: false, showTooltip: true, animated: false,
  chartHeight: 224, scale: { min: 0, max: 80, intervals: 4 },
}
const expenses: VerticalBarChartProps = {
  ...revenue,
  legends: revenue.legends.slice(0, 2),
  showLine: false, lineSeries: [],
  barSpacing: 4, categorySpacing: 12, gridLineVariant: 'solid',
}
const regions: HorizontalBarChartProps = {
  data: ['Europe', 'Asia', 'Americas', 'Africa'].map((category, i) => ({
    category, bars: [
      { legendId: 'actual', value: [82, 64, 70, 34][i] },
      { legendId: 'goal', value: [90, 70, 65, 45][i] },
    ],
  })),
  legends: [
    { id: 'actual', label: 'Actual', color: teal },
    { id: 'goal', label: 'Goal', color: slate },
  ],
  barHeight: 14, barSpacing: 4, categorySpacing: 14,
  scale: { min: 0, max: 100, intervals: 4 },
  showTooltip: true, animated: false,
}
const compactBars: HorizontalBarChartProps = {
  ...channels, showLegend: false, showGrid: false, showValueGrid: false,
  showBaselineAxis: false, showLeftAxis: false,
  barHeight: 18, categorySpacing: 12,
}
const conversion: VerticalBarChartProps = {
  ...trend,
  legends: [{ id: 'conversion', label: 'Conversion rate', color: teal }],
  lineSeries: [{ legendId: 'conversion', values: [2, 3, 2.5, 4, 3.5, 5] }],
  scale: { min: 0, max: 6, intervals: 3 }, showLinePoints: true,
}
const cleanTrend: VerticalBarChartProps = {
  ...trend, showGrid: false, showValueGrid: false, showLinePoints: false,
  showBaselineAxis: false, showLeftAxis: false, lineWidth: 3,
}
const budget = {
  ...traffic,
  data: [48, 25, 15, 12].map((value, i) => ({ value, legendId: ['staff', 'product', 'marketing', 'other'][i] })),
  legends: [
    { id: 'staff', label: 'Staff', color: '#2563eb' },
    { id: 'product', label: 'Product', color: '#0891b2' },
    { id: 'marketing', label: 'Marketing', color: '#7c3aed' },
    { id: 'other', label: 'Other', color: '#64748b' },
  ],
  padAngle: 2,
}
const completion = {
  ...donut,
  data: [{ legendId: 'done', value: 76 }, { legendId: 'remaining', value: 24 }],
  legends: [{ id: 'done', label: 'Complete', color: teal }, { id: 'remaining', label: 'Remaining', color: '#cbd5e1' }],
  innerRadiusRatio: 0.78,
}
const browserShare = {
  ...traffic,
  data: [62, 20, 11, 7].map((value, i) => ({ value, legendId: ['chrome', 'safari', 'firefox', 'other'][i] })),
  legends: [
    { id: 'chrome', label: 'Chrome', color: blue },
    { id: 'safari', label: 'Safari', color: teal },
    { id: 'firefox', label: 'Firefox', color: amber },
    { id: 'other', label: 'Other', color: slate },
  ],
  innerRadiusRatio: 0.42, padAngle: 3, showLabels: false,
}
const skills = {
  ...radar,
  axes: ['React', 'TypeScript', 'Testing', 'CSS', 'Accessibility', 'Tooling'],
  legends: [{ id: 'skills', label: 'Skill level', color: blue, fillOpacity: 0.23 }],
  series: [{ legendId: 'skills', values: [9, 8, 6, 8, 7, 8] }],
  dotRadius: 4,
}
const benchmarks = {
  ...radar,
  axes: ['Latency', 'Memory', 'Size', 'Speed', 'Stability', 'Coverage'],
  legends: [...radar.legends, { id: 'baseline', label: 'Baseline', color: amber, fillOpacity: 0.08 }],
  series: [
    { legendId: 'current', values: [8, 7, 9, 8, 6, 7] },
    { legendId: 'target', values: [9, 9, 8, 9, 9, 8] },
    { legendId: 'baseline', values: [5, 6, 7, 5, 6, 5] },
  ],
}
const minimalRadar = {
  ...radar, showGrid: false, showLegend: false, strokeWidth: 2, dotRadius: 2,
  legends: [radar.legends[0]], series: [radar.series[0]],
}

const signed: VerticalBarChartProps = {
  data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((category, i) => ({
    id: category, category, bars: [{ legendId: 'change', value: [-32, 18, -15, 42, 28, -8][i] }],
  })),
  legends: [{ id: 'change', label: 'Net cash flow', color: teal }],
  chartHeight: 224, showTooltip: true, showValues: true, animated: false,
  scale: { min: -50, max: 50, intervals: 4 },
}
const signedHorizontal: HorizontalBarChartProps = {
  data: ['Europe', 'Asia', 'Americas', 'Africa'].map((category, i) => ({
    id: category, category, bars: [{ legendId: 'delta', value: [36, -24, 18, -12][i] }],
  })),
  legends: [{ id: 'delta', label: 'Net growth', color: blue }],
  scale: { min: -40, max: 40, intervals: 4 },
  showTooltip: true, showValues: true, animated: false, barHeight: 26, categorySpacing: 14,
}
const smallSlices = {
  ...traffic,
  data: [70, 24, 5, 1].map((value, i) => ({ legendId: traffic.legends[i].id, value })),
  innerRadiusRatio: 0.62, padAngle: 5, showLabels: false,
}
const sparseTrend: VerticalBarChartProps = {
  ...trend,
  legends: [trend.legends[0]],
  lineSeries: [{ legendId: 'active', values: [32, 46, Number.NaN, 65, 72, 85] }],
}

function exampleCode(component: string, props: object) {
  return 'import { ' + component + " } from 'react-chart-lite'\n\n" +
    "import type { ComponentProps } from 'react'\n\n" +
    'const props: ComponentProps<typeof ' + component + '> = ' + JSON.stringify(props, (_key, value) => typeof value === 'number' && !Number.isFinite(value) ? '__RCL_NAN__' : value, 2).replaceAll('"__RCL_NAN__"', 'Number.NaN') + '\n\n' +
    'export default function Example() {\n  return <' + component + ' {...props} />\n}\n'
}

function CopyButton({ value, label = 'Copy' }: { value: string; label?: string }) {
  const [status, setStatus] = useState('')
  return <button type="button" className="demo-copy" onClick={async () => {
    try {
      await navigator.clipboard.writeText(value)
      setStatus('Copied')
    } catch {
      setStatus('Select text to copy')
    }
  }}><span aria-live="polite">{status || label}</span></button>
}

type Category = 'All' | 'Bar' | 'Line' | 'Pie & donut' | 'Radar'
type Example = {
  name: string
  description: string
  component: string
  category: Exclude<Category, 'All'>
  props: object
  preview: ReactNode
}

const examples: Example[] = [
  { name: 'Revenue overview', description: 'Grouped columns with a target line.', component: 'VerticalBarChart', category: 'Bar', props: revenue, preview: <VerticalBarChart {...revenue} /> },
  { name: 'Acquisition channels', description: 'Compare ranked categories at a glance.', component: 'HorizontalBarChart', category: 'Bar', props: channels, preview: <HorizontalBarChart {...channels} /> },
  { name: 'Traffic distribution', description: 'Show how each source contributes to the whole.', component: 'PieChart', category: 'Pie & donut', props: traffic, preview: <PieChart {...traffic} /> },
  { name: 'Traffic mix', description: 'A compact ring with separated segments.', component: 'PieChart', category: 'Pie & donut', props: donut, preview: <PieChart {...donut} /> },
  { name: 'Product scorecard', description: 'Compare performance across five dimensions.', component: 'RadarChart', category: 'Radar', props: radar, preview: <RadarChart {...radar} /> },
  { name: 'Audience growth', description: 'Line-only mode with two trend series.', component: 'VerticalBarChart', category: 'Line', props: trend, preview: <VerticalBarChart {...trend} /> },
  { name: 'Daily orders', description: 'Single-series columns with value labels.', component: 'VerticalBarChart', category: 'Bar', props: orders, preview: <VerticalBarChart {...orders} /> },
  { name: 'Revenue and cost', description: 'Grouped bars with a solid grid.', component: 'VerticalBarChart', category: 'Bar', props: expenses, preview: <VerticalBarChart {...expenses} /> },
  { name: 'Regional targets', description: 'Compare two series across regions.', component: 'HorizontalBarChart', category: 'Bar', props: regions, preview: <HorizontalBarChart {...regions} /> },
  { name: 'Channel ranking', description: 'Compact bars without grid or axes.', component: 'HorizontalBarChart', category: 'Bar', props: compactBars, preview: <HorizontalBarChart {...compactBars} /> },
  { name: 'Conversion trend', description: 'Single line with visible data points.', component: 'VerticalBarChart', category: 'Line', props: conversion, preview: <VerticalBarChart {...conversion} /> },
  { name: 'Minimal trends', description: 'Two clean lines without grid or axes.', component: 'VerticalBarChart', category: 'Line', props: cleanTrend, preview: <VerticalBarChart {...cleanTrend} /> },
  { name: 'Budget allocation', description: 'Separated slices using a different palette.', component: 'PieChart', category: 'Pie & donut', props: budget, preview: <PieChart {...budget} /> },
  { name: 'Task completion', description: 'Two-part progress ring.', component: 'PieChart', category: 'Pie & donut', props: completion, preview: <PieChart {...completion} /> },
  { name: 'Browser share', description: 'Wide donut segments with hover labels.', component: 'PieChart', category: 'Pie & donut', props: browserShare, preview: <PieChart {...browserShare} /> },
  { name: 'Developer skill profile', description: 'Single-series radar with six axes.', component: 'RadarChart', category: 'Radar', props: skills, preview: <RadarChart {...skills} /> },
  { name: 'Benchmark comparison', description: 'Three series on six dimensions.', component: 'RadarChart', category: 'Radar', props: benchmarks, preview: <RadarChart {...benchmarks} /> },
  { name: 'Net cash flow', description: 'Positive and negative columns share a zero baseline.', component: 'VerticalBarChart', category: 'Bar', props: signed, preview: <VerticalBarChart {...signed} /> },
  { name: 'Regional growth', description: 'Diverging horizontal bars for signed comparisons.', component: 'HorizontalBarChart', category: 'Bar', props: signedHorizontal, preview: <HorizontalBarChart {...signedHorizontal} /> },
  { name: 'Small segments', description: 'Adaptive slice padding preserves a one-percent segment.', component: 'PieChart', category: 'Pie & donut', props: smallSlices, preview: <PieChart {...smallSlices} /> },
  { name: 'Incomplete time series', description: 'Missing values leave a gap instead of inventing a zero.', component: 'VerticalBarChart', category: 'Line', props: sparseTrend, preview: <VerticalBarChart {...sparseTrend} /> },
  { name: 'Minimal scorecard', description: 'A radar without grid or legend.', component: 'RadarChart', category: 'Radar', props: minimalRadar, preview: <RadarChart {...minimalRadar} /> },
]
const categories: Category[] = ['All', 'Bar', 'Line', 'Pie & donut', 'Radar']

function ExampleCard({ example }: { example: Example }) {
  const code = exampleCode(example.component, example.props)
  return (
    <article className="demo-card">
      <header className="demo-card-header">
        <div className="demo-card-meta"><span className="demo-kind">{example.category}</span><span className="demo-live"><i /> Interactive</span></div>
        <h3>{example.name}</h3>
        <p>{example.description}</p>
      </header>
      <div className={'demo-preview' + (example.component === 'HorizontalBarChart' ? ' demo-horizontal' : '')}>
        {example.preview}
      </div>
      <details className="demo-code">
        <summary><code>{example.component}</code><span>View code</span></summary>
        <div className="demo-code-body">
          <div className="demo-code-tools"><span>React / TSX</span><CopyButton value={code} /></div>
          <pre tabIndex={0}><code>{code}</code></pre>
        </div>
      </details>
    </article>
  )
}

export default function GalleryPage() {
  const [category, setCategory] = useState<Category>('All')
  const [advanced, setAdvanced] = useState(false)
  const [query, setQuery] = useState('')
  const visible = examples.filter(example => (category === 'All' || example.category === category) && [example.name, example.description, example.component].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="demo-shell">
      <header className="demo-topbar">
        <div className="demo-topbar-inner">
          <a className="demo-brand" href="#" aria-label="React Chart Lite home">
            <span className="demo-mark" aria-hidden="true"><i /><i /><i /></span>
            React Chart Lite <span className="demo-version">v{version}</span>
          </a>
          <nav aria-label="Project links">
            <a href={repository + '/blob/main/docs/api.md'}>Docs</a>
            <a href="https://www.npmjs.com/package/react-chart-lite">npm</a>
            <a href={repository}>GitHub ↗</a>
          </nav>
        </div>
      </header>
      <main className="demo-main">
        <section className="demo-hero">
          <div>
            <p className="demo-eyebrow"><span className="demo-status-dot" /> OPEN SOURCE / REACT + TYPESCRIPT</p>
            <h1>Small library.<br /><span>Clearer data.</span></h1>
            <p className="demo-intro">Build accessible, customizable charts without a heavyweight charting framework. Explore real components, then copy the React code.</p>
            <div className="demo-actions">
              <a className="demo-primary" href="#examples">Explore examples ↓</a>
              <a className="demo-secondary" href={repository + '#quick-start'}>Quick start ↗</a>
            </div>
          </div>
          <div className="demo-install">
            <div className="demo-install-heading"><span className="demo-install-label">INSTALL IN YOUR PROJECT</span><span className="demo-version">v{version}</span></div>
            <div className="demo-command"><code>{installCommand}</code><CopyButton value={installCommand} /></div>
            <div className="demo-stats"><div><strong>{examples.length}</strong><span>Live examples</span></div><div><strong>4</strong><span>Components</span></div><div><strong>0</strong><span>Extra runtime deps</span></div></div>
            <p>MIT license · React 18 &amp; 19 · TypeScript</p>
          </div>
        </section>
        <section id="examples" aria-labelledby="examples-heading">
          <div className="demo-section-title"><div><h2 id="examples-heading">Chart examples</h2><p>Interactive previews built with the actual library.</p></div><span aria-live="polite">{visible.length} examples</span></div>
          <div className="demo-toolbar">
            <div className="demo-filters" role="group" aria-label="Filter chart examples">
              {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}<span>{item === 'All' ? examples.length : examples.filter(example => example.category === item).length}</span></button>)}
            </div>
            <label className="demo-search"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search examples" aria-label="Search examples" /></label>
          </div>
          <div className="demo-grid">
            {visible.map(example => <ExampleCard key={example.name} example={example} />)}
            {visible.length === 0 && <div className="demo-empty"><strong>No matching examples</strong><p>Try another search or chart type.</p><button type="button" className="demo-secondary" onClick={() => { setQuery(''); setCategory('All') }}>Reset filters</button></div>}
          </div>
        </section>
        <section className="demo-advanced">
          <div><h2>Advanced examples</h2><p>Explore configuration variants, custom styling and larger datasets.</p></div>
          <button className="demo-secondary" type="button" aria-expanded={advanced} aria-controls="advanced-examples" onClick={() => setAdvanced(!advanced)}>{advanced ? 'Hide examples' : 'Show examples'}</button>
        </section>
        <div id="advanced-examples" hidden={!advanced}>
          {advanced && <Suspense fallback={<p role="status">Loading advanced examples…</p>}><div className="demo-legacy"><AdvancedGallery /></div></Suspense>}
        </div>
        <footer className="demo-footer"><span>React Chart Lite · MIT licensed</span><a href={repository + '/blob/main/CONTRIBUTING.md'}>Contribute on GitHub ↗</a></footer>
      </main>
    </div>
  )
}
