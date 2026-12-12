import { createRoot } from 'react-dom/client'
import { VerticalBarChart, HorizontalBarChart, PieChart, RadarChart } from 'react-chart-lite'
import './showcase.css'

const barLegends = [
  { id: 'revenue', label: 'Revenue', color: '#2563eb' },
  { id: 'cost', label: 'Cost', color: '#94a3b8' },
]
const barData = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((category, i) => ({
  category,
  bars: [
    { legendId: 'revenue', value: [120, 165, 145, 190, 175, 220][i] },
    { legendId: 'cost', value: [75, 90, 80, 110, 95, 120][i] },
  ],
}))
const channelLegends = [{ id: 'visits', label: 'Visits', color: '#2563eb' }]
const channelData = ['Search', 'Direct', 'Referral', 'Social'].map((category, i) => ({
  category, bars: [{ legendId: 'visits', value: [78, 56, 39, 24][i] }],
}))
const trafficLegends = [
  { id: 'search', label: 'Search', color: '#2563eb' },
  { id: 'direct', label: 'Direct', color: '#0f766e' },
  { id: 'referral', label: 'Referral', color: '#f59e0b' },
  { id: 'social', label: 'Social', color: '#94a3b8' },
]
const trafficData = [45, 28, 17, 10].map((value, i) => ({ value, legendId: trafficLegends[i].id }))
const radarLegends = [
  { id: 'current', label: 'Current', color: '#2563eb', fillOpacity: 0.16 },
  { id: 'target', label: 'Target', color: '#0f766e', fillOpacity: 0.12 },
]

function Showcase() {
  return (
    <main className="showcase">
      <header className="showcase-header">
        <div><span className="eyebrow">REACT CHART LITE</span><h1>Data, made clear.</h1><p>Composable charts for React applications.</p></div>
        <span className="tag">TypeScript · React</span>
      </header>
      <div className="gallery">
        <article className="chart-card" data-chart="vertical">
          <VerticalBarChart title="Monthly revenue" subtitle="Revenue and cost with target trend" data={barData}
            legends={[...barLegends, { id: 'target', label: 'Target', color: '#0f766e' }]}
            showLine lineSeries={[{ legendId: 'target', values: [135, 150, 165, 185, 200, 215], dashed: true }]}
            chartHeight={230} animated={false} scale={{ min: 0, max: 250, intervals: 5, formatter: String }} showTooltip />
        </article>
        <article className="chart-card" data-chart="horizontal">
          <HorizontalBarChart title="Acquisition channels" subtitle="Visits by source" data={channelData} legends={channelLegends}
            barHeight={32} categorySpacing={16} animated={false} showValues scale={{ min: 0, max: 100, intervals: 5, formatter: String }} showTooltip />
        </article>
        <article className="chart-card" data-chart="pie">
          <PieChart title="Traffic distribution" subtitle="Share of total visits" data={trafficData} legends={trafficLegends}
            size={300} innerRadiusRatio={0.58} padAngle={2} showTooltip />
        </article>
        <article className="chart-card" data-chart="radar">
          <RadarChart title="Product scorecard" subtitle="Current performance vs target" axes={['Speed', 'Quality', 'Coverage', 'Reliability', 'Usability']}
            legends={radarLegends} series={[{ legendId: 'current', values: [8, 6, 7, 8, 6] }, { legendId: 'target', values: [9, 9, 8, 9, 8] }]}
            size={300} scale={{ min: 0, max: 10, intervals: 5 }} showTooltip />
        </article>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<Showcase />)
