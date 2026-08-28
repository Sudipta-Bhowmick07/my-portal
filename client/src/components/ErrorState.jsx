export default function ErrorState({ message, onRetry }) {
  return (
    <div
      className="card"
      style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}
    >
      <p style={{ color: 'var(--danger)', fontWeight: 600, marginBottom: 8 }}>
        Couldn't load this
      </p>
      <p style={{ marginBottom: onRetry ? 16 : 0 }}>{message}</p>
      {onRetry && (
        <button className="btn-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  )
}
