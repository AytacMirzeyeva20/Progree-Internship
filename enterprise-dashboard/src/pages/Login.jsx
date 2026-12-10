import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Eye, EyeOff, ShieldCheck } from 'lucide-react'
import { useAuth, DEMO } from '../context/AuthContext'

export default function Login() {
  const { login, status } = useAuth()
  const loc = useLocation()
  const [f, setF] = useState({ email: '', password: '' })
  const [errs, setErrs] = useState({})
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  if (status === 'authed') return <Navigate to={loc.state?.from?.pathname || '/'} replace />

  const submit = async (e) => {
    e.preventDefault(); setErr('')
    const v = {}
    if (!/^\S+@\S+\.\S+$/.test(f.email)) v.email = 'Enter a valid email address.'
    if (f.password.length < 6) v.password = 'Password must be at least 6 characters.'
    setErrs(v)
    if (Object.keys(v).length) return
    setBusy(true)
    try { await login(f.email, f.password) } catch (x) { setErr(x.message); setBusy(false) }
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  return (
    <div className="login">
      <form className="login-card" onSubmit={submit} noValidate>
        <span className="logo big">N</span>
        <h1>Welcome back</h1>
        <p className="mu">Sign in to the Northwind Enterprise Portal</p>
        {err && <div className="alert" role="alert">{err}</div>}
        <label>Email
          <input className="input" type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" autoComplete="username" />
          {errs.email && <small className="down">{errs.email}</small>}
        </label>
        <label>Password
          <div className="pw">
            <input className="input" type={show ? 'text' : 'password'} value={f.password} onChange={set('password')} placeholder="••••••••" autoComplete="current-password" />
            <button type="button" className="icon-btn" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
          </div>
          {errs.password && <small className="down">{errs.password}</small>}
        </label>
        <button className="btn primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <div className="demo"><ShieldCheck size={16} />
          <div><b>Demo credentials</b><br />{DEMO.email} / {DEMO.password}</div>
          <button type="button" className="link" onClick={() => setF(DEMO)}>Fill</button>
        </div>
      </form>
    </div>
  )
}
