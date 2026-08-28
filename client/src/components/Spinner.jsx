export default function Spinner({ fullPage = false }) {
  const style = fullPage
    ? { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }
    : { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 0' }

  return (
    <div style={style} role="status" aria-label="Loading">
      <div
        style={{
          width: 22,
          height: 22,
          border: '2.5px solid var(--border)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
          animation: 'spin 0.7s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
