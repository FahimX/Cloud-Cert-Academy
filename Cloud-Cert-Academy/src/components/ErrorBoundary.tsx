import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error('Application rendering failed:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto max-w-xl p-6" role="alert">
          <h1 className="text-xl font-bold">This page could not be displayed</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Your saved progress has not been reset. Reload the page or return to the dashboard.</p>
          <div className="mt-4 flex gap-2">
            <button onClick={() => window.location.reload()} className="min-h-11 rounded-lg bg-aws-500 px-4 py-2 text-sm font-semibold text-black">Reload</button>
            <a href="/" className="min-h-11 rounded-lg border px-4 py-2 text-sm">Dashboard</a>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}
