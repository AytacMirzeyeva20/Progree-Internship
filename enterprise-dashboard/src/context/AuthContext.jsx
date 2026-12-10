import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const KEY = 'edp_token', SECRET = 'edp-demo-secret', TTL = 30 * 60 * 1000
export const DEMO = { email: 'admin@enterprise.com', password: 'Admin@123' }

const sign = (s) => { let h = 0; for (const c of s + SECRET) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(16) }
const issue = (email) => { const p = btoa(JSON.stringify({ sub: email, iat: Date.now(), exp: Date.now() + TTL })); return `${p}.${sign(p)}` }


export function validateToken(t) {
  if (!t) return null
  try {
    const [p, sig] = t.split('.')
    if (!p || sign(p) !== sig) return null
    const data = JSON.parse(atob(p))
    return data.exp > Date.now() ? data : null
  } catch { return null }
}
const read = () => { try { return validateToken(localStorage.getItem(KEY)) } catch { return null } }

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(read)

  const logout = useCallback(() => { localStorage.removeItem(KEY); setSession(null) }, [])

  const login = useCallback(async (email, password) => {
    await new Promise((r) => setTimeout(r, 900)) // simulated network latency
    if (email.trim().toLowerCase() !== DEMO.email || password !== DEMO.password) throw new Error('Invalid email or password.')
    const token = issue(email.trim().toLowerCase())
    localStorage.setItem(KEY, token)
    setSession(validateToken(token))
  }, [])

  useEffect(() => {
    const id = setInterval(() => { if (!read()) logout() }, 10000)
    return () => clearInterval(id)
  }, [logout])

  return <Ctx.Provider value={{ session, status: session ? 'authed' : 'anon', login, logout }}>{children}</Ctx.Provider>
}
