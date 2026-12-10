import { Search, ArrowUp, ArrowDown, ChevronsUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTable } from '../hooks/useTable'
import { Card } from './ui'


export default function TableView({ rows, columns, searchKeys, filters = [], initialQuery = '', placeholder = 'Search…' }) {
  const t = useTable(rows, { searchKeys, filters, initialQuery })
  const label = (k) => columns.find((c) => c.key === k)?.label
  const from = t.total ? (t.page - 1) * t.pageSize + 1 : 0
  return (
    <Card>
      <div className="toolbar">
        <label className="search"><Search size={16} />
          <input value={t.query} onChange={(e) => t.setQuery(e.target.value)} placeholder={placeholder} aria-label="Search" />
        </label>
        {filters.map((f) => (
          <select key={f.key} className="input" aria-label={f.label} value={t.fv[f.key] || 'all'} onChange={(e) => t.setFilter(f.key, e.target.value)}>
            <option value="all">All {f.label}</option>
            {f.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        ))}
      </div>
      <p className="mu hint">
        Click a header to sort · <b>Shift+Click</b> to add more sort columns.
        {t.sorts.length > 0 && <> Sorted by: <b>{t.sorts.map((s) => `${label(s.key)} ${s.dir === 'asc' ? '↑' : '↓'}`).join(' › ')}</b> <button className="link" onClick={t.clearSort}>Clear</button></>}
      </p>
      <div className="scroll">
        <table>
          <thead><tr>
            {columns.map((c) => {
              const i = t.sorts.findIndex((s) => s.key === c.key)
              const s = t.sorts[i]
              return (
                <th key={c.key} aria-sort={s ? (s.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
                  <button className="th" onClick={(e) => t.toggleSort(c.key, e.shiftKey)}>
                    {c.label}
                    {s ? (s.dir === 'asc' ? <ArrowUp size={14} /> : <ArrowDown size={14} />) : <ChevronsUpDown size={14} className="dim" />}
                    {s && t.sorts.length > 1 && <sup className="prio">{i + 1}</sup>}
                  </button>
                </th>
              )
            })}
          </tr></thead>
          <tbody>
            {t.pageRows.map((r) => <tr key={r.id}>{columns.map((c) => <td key={c.key}>{c.render ? c.render(r) : r[c.key]}</td>)}</tr>)}
            {!t.pageRows.length && <tr><td colSpan={columns.length} className="empty">No matching records found.</td></tr>}
          </tbody>
        </table>
      </div>
      <footer className="pager">
        <span className="mu">Showing {from}–{Math.min(t.page * t.pageSize, t.total)} of {t.total}</span>
        <div>
          <button className="btn ghost" disabled={t.page <= 1} onClick={() => t.setPage(t.page - 1)} aria-label="Previous page"><ChevronLeft size={16} /></button>
          <span className="pg">Page {t.page} / {t.pageCount}</span>
          <button className="btn ghost" disabled={t.page >= t.pageCount} onClick={() => t.setPage(t.page + 1)} aria-label="Next page"><ChevronRight size={16} /></button>
        </div>
      </footer>
    </Card>
  )
}
