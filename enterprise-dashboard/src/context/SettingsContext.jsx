import { createContext, useContext, useState, useEffect } from 'react'
import { DEMO } from './AuthContext'

const KEY = 'edp_settings'
const defaults = { name: 'Alex Morgan', email: DEMO.email, role: 'Administrator', language: 'English', currency: 'USD', theme: 'light', notify: { email: true, push: true, weekly: false, security: true } }
const Ctx = createContext(null)
export const useSettings = () => useContext(Ctx)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => { try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY)) } } catch { return defaults } })
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme
    try { localStorage.setItem(KEY, JSON.stringify(settings)) } catch { /* ignore */ }
  }, [settings])
  return <Ctx.Provider value={{ settings, setSettings }}>{children}</Ctx.Provider>
}
