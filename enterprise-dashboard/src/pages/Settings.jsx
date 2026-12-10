import { useState } from 'react'
import { Card } from '../components/ui'
import { useSettings } from '../context/SettingsContext'

const toggles = [['email', 'Email notifications'], ['push', 'Push notifications'], ['weekly', 'Weekly summary report'], ['security', 'Security alerts']]

export default function Settings() {
  const { settings, setSettings } = useSettings()
  const [d, setD] = useState(settings)
  const [saved, setSaved] = useState(false)
  const set = (k) => (e) => { setSaved(false); setD({ ...d, [k]: e.target.value }) }
  const save = (e) => { e.preventDefault(); setSettings(d); setSaved(true) }
  return (
    <form onSubmit={save}>
      <div className="head"><div><h1>Settings</h1><p className="mu">Manage your profile and preferences</p></div>
        <button className="btn primary">Save changes</button></div>
      {saved && <div className="alert ok-a" role="status">Settings saved.</div>}
      <div className="grid two">
        <Card title="Profile information">
          <div className="form">
            <label>Full name<input className="input" value={d.name} onChange={set('name')} required /></label>
            <label>Email<input className="input" type="email" value={d.email} onChange={set('email')} required /></label>
            <label>Role<input className="input" value={d.role} onChange={set('role')} /></label>
          </div>
        </Card>
        <Card title="Account preferences">
          <div className="form">
            <label>Language<select className="input" value={d.language} onChange={set('language')}><option>English</option><option>Azərbaycanca</option><option>Türkçe</option></select></label>
            <label>Currency<select className="input" value={d.currency} onChange={set('currency')}><option>USD</option><option>EUR</option><option>AZN</option></select></label>
            <label>Theme<select className="input" value={d.theme} onChange={set('theme')}><option value="light">Light</option><option value="dark">Dark</option></select></label>
          </div>
        </Card>
        <Card title="Notification settings">
          <div className="form">
            {toggles.map(([k, l]) => (
              <label key={k} className="check"><input type="checkbox" checked={d.notify[k]} onChange={(e) => { setSaved(false); setD({ ...d, notify: { ...d.notify, [k]: e.target.checked } }) }} />{l}</label>
            ))}
          </div>
        </Card>
      </div>
    </form>
  )
}
