import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="spin-wrap" style={{ flexDirection: 'column', gap: 12 }}>
        <h2>Something went wrong</h2>
        <p className="mu">{this.state.error.message}</p>
        <button className="btn" onClick={() => window.location.assign('/')}>Reload dashboard</button>
      </div>
    )
  }
}
