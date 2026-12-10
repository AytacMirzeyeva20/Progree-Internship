export const Card = ({ title, action, children, className = '' }) => (
  <section className={'card ' + className}>
    {(title || action) && <header className="card-h"><h3>{title}</h3>{action}</header>}
    {children}
  </section>
)
const tone = { Active: 'ok', Completed: 'ok', Pending: 'warn', Inactive: 'err', Failed: 'err', Refunded: 'info' }
export const Badge = ({ value }) => <span className={'badge ' + (tone[value] || 'info')}>{value}</span>
export const StatCard = ({ label, value, delta, icon: Icon }) => (
  <div className="card stat">
    <div className="ico"><Icon size={18} /></div>
    <div>
      <p className="mu">{label}</p>
      <h2>{value}</h2>
      {delta != null && <small className={delta >= 0 ? 'up' : 'down'}>{delta >= 0 ? '+' : ''}{delta}% vs last month</small>}
    </div>
  </div>
)
export const Spinner = () => <div className="spin-wrap"><div className="spin" /></div>
