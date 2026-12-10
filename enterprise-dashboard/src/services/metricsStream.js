import seed from '../data/metrics.json'

export const getInitialMetrics = () => ({ latest: { ...seed.live }, history: [...seed.history] })

/**
 * SIMULATED stream. No server exists - a timer generates JSON messages.
 * To go real, replace the body with:
 *   const ws = new WebSocket(URL); ws.onmessage = (e) => onMessage(JSON.parse(e.data)); return () => ws.close()
 * Message shape: { ts, revenue, users, orders, conversion }
 */
export function subscribe(onMessage, intervalMs = 2000) {
  let cur = { ...seed.live }
  const id = setInterval(() => {
    cur = {
      ts: Date.now(),
      revenue: cur.revenue + Math.round(200 + Math.random() * 1600),
      users: cur.users + Math.round(Math.random() * 4),
      orders: cur.orders + Math.round(Math.random() * 3),
      conversion: +Math.min(9, Math.max(1, cur.conversion + (Math.random() - 0.5) * 0.1)).toFixed(2),
    }
    onMessage(cur)
  }, intervalMs)
  return () => clearInterval(id) // cleanup on unmount
}
