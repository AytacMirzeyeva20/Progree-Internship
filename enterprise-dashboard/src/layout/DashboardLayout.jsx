import { useState, useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, BarChart3, Users, CreditCard, Settings, LogOut, Search, Bell, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useSettings } from '../context/SettingsContext'
import notes from '../data/metrics.json'

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/users', label: 'Users', icon: Users },
  { to: '/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function DashboardLayout() {
  const [open, setOpen] = useState(false)
  const [bell, setBell] = useState(false)
  const [q, setQ] = useState('')
  const { logout } = useAuth()
  const { settings } = useSettings()
  const nav = useNavigate()
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); setBell(false) }, [pathname])

  const search = (e) => { e.preventDefault(); if (q.trim()) nav(`/users?q=${encodeURIComponent(q.trim())}`) }
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <div className="shell">
      <aside className={'side' + (open ? ' open' : '')}>
        <div className="brand"><span className="logo">N</span> Northwind
          <button className="icon-btn close" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        <nav>
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => 'nav' + (isActive ? ' active' : '')}><Icon size={18} />{label}</NavLink>
          ))}
        </nav>
        <button className="nav logout" onClick={logout}><LogOut size={18} />Logout</button>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="main">
        <header className="top">
          <button className="icon-btn burger" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
          <form className="search" onSubmit={search}><Search size={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search users…" aria-label="Global search" />
          </form>
          <span className="date mu">{date}</span>
          <div className="pop-wrap">
            <button className="icon-btn" onClick={() => setBell((b) => !b)} aria-label="Notifications"><Bell size={18} /><i className="dot" /></button>
            {bell && <div className="pop">{notes.notifications.map((n) => <p key={n}>{n}</p>)}</div>}
          </div>
          <button className="profile" onClick={() => nav('/settings')}>
            <span className="avatar">{settings.name[0]}</span>
            <span className="pname"><b>{settings.name}</b><small className="mu">{settings.role}</small></span>
          </button>
        </header>
        <main className="page"><Outlet /></main>
      </div>
    </div>
  )
}
