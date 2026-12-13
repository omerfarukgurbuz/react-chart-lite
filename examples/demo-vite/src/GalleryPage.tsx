import { lazy, Suspense, useState, type ReactNode } from 'react'
import {
  VerticalBarChart, HorizontalBarChart, PieChart, RadarChart,
  type VerticalBarChartProps, type HorizontalBarChartProps,
} from 'react-chart-lite'
import './App.css'

const AdvancedGallery = lazy(() => import('./App'))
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

function exampleCode(component: string, props: object) {
  return 'import { ' + component + " } from 'react-chart-lite'\n\n" +
    "import type { ComponentProps } from 'react'\n\n" +
    'const props: ComponentProps<typeof ' + component + '> = ' + JSON.stringify(props, null, 2) + '\n\n' +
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
]
const categories: Category[] = ['All', 'Bar', 'Line', 'Pie & donut', 'Radar']

function ExampleCard({ example }: { example: Example }) {
  const code = exampleCode(example.component, example.props)
  return (
    <article className="demo-card">
      <header className="demo-card-header">
        <span className="demo-kind">{example.category}</span>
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
  const visible = examples.filter(example => category === 'All' || example.category === category)
  return (
    <div className="demo-shell">
      <header className="demo-topbar">
        <div className="demo-topbar-inner">
          <a className="demo-brand" href="#" aria-label="React Chart Lite home">
            <span className="demo-mark" aria-hidden="true"><i /><i /><i /></span>
            React Chart Lite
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
            <p className="demo-eyebrow">OPEN SOURCE / REACT + TYPESCRIPT</p>
            <h1>Make your data<br />easy to understand.</h1>
            <p className="demo-intro">Lightweight, customizable charts for React. Explore live examples and copy the code to get started.</p>
            <div className="demo-actions">
              <a className="demo-primary" href="#examples">Explore examples ↓</a>
              <a className="demo-secondary" href={repository + '#quick-start'}>Quick start ↗</a>
            </div>
          </div>
          <div className="demo-install">
            <span className="demo-install-label">GET STARTED</span>
            <div className="demo-command"><code>npm install react-chart-lite</code><CopyButton value="npm install react-chart-lite" /></div>
            <p>MIT license · React 18 &amp; 19 · TypeScript</p>
          </div>
        </section>
        <section id="examples" aria-labelledby="examples-heading">
          <div className="demo-section-title"><div><h2 id="examples-heading">Chart examples</h2><p>Interactive previews built with the actual library.</p></div><span aria-live="polite">{visible.length} examples</span></div>
          <div className="demo-filters" role="group" aria-label="Filter chart examples">
            {categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="demo-grid">
            {visible.map(example => <ExampleCard key={example.name} example={example} />)}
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
