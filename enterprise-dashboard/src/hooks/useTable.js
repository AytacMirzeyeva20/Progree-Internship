import { useMemo, useState, useEffect } from 'react'

export function useTable(rows, { searchKeys = [], filters = [], pageSize = 8, initialQuery = '' } = {}) {
  const [query, setQuery] = useState(initialQuery)
  const [fv, setFv] = useState({})
  const [sorts, setSorts] = useState([]) // ordered: [{key, dir}]
  const [page, setPage] = useState(1)

  // click = single sort (asc -> desc -> off); shift+click = add/cycle as extra sort level
  const toggleSort = (key, multi) => setSorts((s) => {
    const i = s.findIndex((x) => x.key === key)
    const cur = s[i]
    const next = !cur ? { key, dir: 'asc' } : cur.dir === 'asc' ? { key, dir: 'desc' } : null
    if (!multi) return next ? [next] : []
    if (i < 0) return [...s, next]
    return next ? s.map((x, j) => (j === i ? next : x)) : s.filter((_, j) => j !== i)
  })

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows.filter((r) =>
      filters.every((f) => !fv[f.key] || fv[f.key] === 'all' || String(r[f.key]) === fv[f.key]) &&
      (!q || searchKeys.some((k) => String(r[k]).toLowerCase().includes(q))))
  }, [rows, query, fv]) // eslint-disable-line

  const sorted = useMemo(() => [...filtered].sort((a, b) => {
    for (const { key, dir } of sorts) {
      const x = a[key], y = b[key]
      const c = typeof x === 'number' ? x - y : String(x).localeCompare(String(y))
      if (c) return dir === 'asc' ? c : -c
    }
    return 0
  }), [filtered, sorts])

  useEffect(() => setPage(1), [query, fv, sorts])
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const cur = Math.min(page, pageCount)
  return {
    query, setQuery, fv, setFilter: (k, v) => setFv((o) => ({ ...o, [k]: v })),
    sorts, toggleSort, clearSort: () => setSorts([]),
    page: cur, pageCount, setPage, total: sorted.length, pageSize,
    pageRows: sorted.slice((cur - 1) * pageSize, cur * pageSize),
  }
}
