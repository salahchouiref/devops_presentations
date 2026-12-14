import { Component } from 'react'

/**
 * If one slide throws, show a small message instead of a blank page —
 * the presenter can keep navigating to the next slide.
 */
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Slide crashed:', error, info?.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center', padding: 40 }}>
        <div>
          <div style={{ fontFamily: 'var(--display)', fontSize: this.props.full ? 32 : 44, fontWeight: 700 }}>Something went wrong here.</div>
          <p style={{ color: 'var(--muted)', fontSize: this.props.full ? 16 : 22, marginTop: 12 }}>
            {this.props.full ? 'Reload the page to continue.' : 'Use → to continue to the next slide.'}
          </p>
          {this.props.full && (
            <button className="btn" style={{ marginTop: 20 }} onClick={() => window.location.reload()}>Reload</button>
          )}
        </div>
      </div>
    )
  }
}
