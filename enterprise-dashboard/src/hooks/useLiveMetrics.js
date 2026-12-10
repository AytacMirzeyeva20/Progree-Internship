import { useEffect, useState } from 'react'
import { getInitialMetrics, subscribe } from '../services/metricsStream'

export function useLiveMetrics(max = 20) {
  const [state, setState] = useState(getInitialMetrics)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return undefined
    return subscribe((m) => setState((s) => ({
      latest: m,
      history: [...s.history, { time: new Date(m.ts).toLocaleTimeString('en-GB'), revenue: m.revenue }].slice(-max),
    })))
  }, [paused, max])
  return { ...state, paused, toggle: () => setPaused((p) => !p) }
}
