import { useState } from 'react'
import { Card } from '../components/ui'
import { LineCard, BarCard } from '../components/Charts'
import { money } from '../utils'
import data from '../data/metrics.json'

const RANGES = [[3, 'Last 3 months'], [6, 'Last 6 months'], [12, 'Last 12 months']]

export default function Analytics() {
  const [range, setRange] = useState(12)
  const rows = data.months.slice(-range)
  const total = rows.reduce((s, m) => s + m.revenue, 0)
  return (
    <>
      <div className="head">
        <div><h1>Analytics</h1><p className="mu">Total revenue in range: <b>{money(total)}</b></p></div>
        <select className="input" value={range} onChange={(e) => setRange(+e.target.value)} aria-label="Date range">
          {RANGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <div className="grid two">
        <Card title="Revenue analytics"><LineCard data={rows} x="month" series={[{ key: 'revenue', name: 'Revenue' }]} /></Card>
        <Card title="Monthly sales"><BarCard data={rows} x="month" series={[{ key: 'sales', name: 'Units sold' }]} /></Card>
        <Card title="User growth"><LineCard data={rows} x="month" fmt={(v) => v.toLocaleString()} series={[{ key: 'users', name: 'Total users' }, { key: 'active', name: 'Active users' }]} /></Card>
        <Card title="Category performance"><BarCard data={data.categories} x="name" horizontal fmt={money} series={[{ key: 'value', name: 'Revenue' }]} /></Card>
      </div>
    </>
  )
}
