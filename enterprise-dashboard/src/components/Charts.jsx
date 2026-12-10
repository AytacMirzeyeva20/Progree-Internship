import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { money } from '../utils'

const COLORS = ['#2563eb', '#c9a227', '#0f766e', '#7c3aed']
const ax = { stroke: '#94a3b8', fontSize: 12, tickLine: false, axisLine: false }
const tip = { contentStyle: { borderRadius: 10, border: '1px solid #e5e9f0', fontSize: 12 } }

const Frame = ({ children, h }) => <div style={{ height: h }}><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>

export function LineCard({ data, x, series, fmt = money, h = 280, domain }) {
  return (
    <Frame h={h}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e5e9f0" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={x} {...ax} />
        <YAxis {...ax} width={56} domain={domain} tickFormatter={(v) => (fmt === money && v >= 1000 ? `$${Math.round(v / 1000)}k` : v)} />
        <Tooltip {...tip} formatter={(v) => fmt(v)} />
        {series.length > 1 && <Legend />}
        {series.map((s, i) => <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={COLORS[i]} strokeWidth={2.5} dot={false} isAnimationActive={false} />)}
      </LineChart>
    </Frame>
  )
}

export function BarCard({ data, x, series, fmt = (v) => v, h = 280, horizontal = false }) {
  return (
    <Frame h={h}>
      <BarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid stroke="#e5e9f0" strokeDasharray="3 3" vertical={horizontal} horizontal={!horizontal} />
        {horizontal ? <XAxis type="number" {...ax} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} /> : <XAxis dataKey={x} {...ax} />}
        {horizontal ? <YAxis type="category" dataKey={x} {...ax} width={80} /> : <YAxis {...ax} width={48} />}
        <Tooltip {...tip} formatter={(v) => fmt(v)} cursor={{ fill: 'rgba(37,99,235,.06)' }} />
        {series.length > 1 && <Legend />}
        {series.map((s, i) => <Bar key={s.key} dataKey={s.key} name={s.name} fill={COLORS[i]} radius={4} maxBarSize={36} />)}
      </BarChart>
    </Frame>
  )
}
