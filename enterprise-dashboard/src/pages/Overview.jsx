import { DollarSign, Users, ShoppingCart, Percent, Pause, Play } from 'lucide-react'
import { StatCard, Card, Badge } from '../components/ui'
import { LineCard, BarCard } from '../components/Charts'
import { useLiveMetrics } from '../hooks/useLiveMetrics'
import { money, num } from '../utils'
import data from '../data/metrics.json'
import tx from '../data/transactions.json'

const recent = [...tx].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)

export default function Overview() {
  const { latest, history, paused, toggle } = useLiveMetrics()
  const d = data.deltas
  // current month's bar reacts to streamed orders
  const sales = data.months.slice(-6).map((m, i, a) => (i === a.length - 1 ? { ...m, sales: m.sales + (latest.orders - data.live.orders) } : m))
  return (
    <>
      <div className="head">
        <div><h1>Dashboard</h1><p className="mu">Real-time overview of your business</p></div>
        <button className={'btn live' + (paused ? ' off' : '')} onClick={toggle}>
          <i className="pulse" />{paused ? 'Paused' : 'Live'} {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
      <div className="grid stats">
        <StatCard label="Total Revenue" value={money(latest.revenue)} delta={d.revenue} icon={DollarSign} />
        <StatCard label="Total Users" value={num(latest.users)} delta={d.users} icon={Users} />
        <StatCard label="Total Orders" value={num(latest.orders)} delta={d.orders} icon={ShoppingCart} />
        <StatCard label="Conversion Rate" value={latest.conversion + '%'} delta={d.conversion} icon={Percent} />
      </div>
      <div className="grid two">
        <Card title="Revenue (live stream)"><LineCard data={history} x="time" series={[{ key: 'revenue', name: 'Revenue' }]} domain={['dataMin - 500', 'dataMax + 500']} /></Card>
        <Card title="Sales · last 6 months"><BarCard data={sales} x="month" series={[{ key: 'sales', name: 'Units sold' }]} /></Card>
      </div>
      <div className="grid two">
        <Card title="Recent transactions">
          <div className="scroll"><table><thead><tr><th>ID</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>{recent.map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.customer}</td><td>{money(r.amount)}</td><td><Badge value={r.status} /></td></tr>)}</tbody></table></div>
        </Card>
        <Card title="Recent activity">
          <ul className="activity">{data.activity.map((a) => <li key={a.text}><i /><div><p>{a.text}</p><small className="mu">{a.who} · {a.when}</small></div></li>)}</ul>
        </Card>
      </div>
    </>
  )
}
