export default function EmptyState({ message, action }) {
  return (
    <div
      className="card"
      style={{ padding: '40px 24px', textAlign: 'center', color: 'var(--text-muted)' }}
    >
      <p style={{ marginBottom: action ? 16 : 0 }}>{message}</p>
      {action}
    </div>
  )
}
