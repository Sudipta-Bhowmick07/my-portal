import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        color: 'var(--text-muted)',
      }}
    >
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>404</div>
      <h1 style={{ fontSize: 20, color: 'var(--text)' }}>Page not found</h1>
      <Link to="/">Back to dashboard</Link>
    </div>
  )
}
