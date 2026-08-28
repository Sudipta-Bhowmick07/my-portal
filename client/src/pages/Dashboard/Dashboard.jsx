import { useEffect, useState } from 'react'
import { useAuthStore } from '../../store/useAuthStore'
import { listProjects } from '../../api/projects'
import Spinner from '../../components/Spinner'
import ErrorState from '../../components/ErrorState'
import EmptyState from '../../components/EmptyState'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const user = useAuthStore((s) => s.user)
  const [data, setData] = useState({ items: [], total: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    listProjects({ page: 1, limit: 5 })
      .then(({ data }) => { if (!cancelled) setData(data) })
      .catch((err) => {
        if (!cancelled) setError(err.response?.data?.message ?? 'Failed to load projects')
      })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [reloadKey])

  const activeCount = data.items.filter((p) => p.status === 'active').length

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Welcome back, {user?.name?.split(' ')[0]}</h1>
        <p className={styles.subtitle}>Here's what's happening in your portal.</p>
      </div>

      <div className={styles.grid}>
        <div className={`card ${styles.stat}`}>
          <div className={styles.statLabel}>Your projects</div>
          <div className={styles.statValue}>{data.total}</div>
        </div>
        <div className={`card ${styles.stat}`}>
          <div className={styles.statLabel}>Active</div>
          <div className={styles.statValue}>{activeCount}</div>
        </div>
        <div className={`card ${styles.stat}`}>
          <div className={styles.statLabel}>Role</div>
          <div className={styles.statValue} style={{ textTransform: 'capitalize' }}>{user?.role}</div>
        </div>
      </div>

      <div className={`card ${styles.section}`}>
        <h2 className={styles.sectionTitle}>Recent projects</h2>

        {loading && <Spinner />}
        {!loading && error && (
          <ErrorState message={error} onRetry={() => setReloadKey((k) => k + 1)} />
        )}
        {!loading && !error && data.items.length === 0 && (
          <EmptyState message="No projects yet. Head to the Projects page to create your first one." />
        )}
        {!loading && !error && data.items.length > 0 && (
          <div>
            {data.items.map((p) => (
              <div key={p._id} className={styles.projectRow}>
                <div>
                  <div className={styles.projectName}>{p.name}</div>
                  <div className={styles.projectMeta}>
                    {p.status} · updated {new Date(p.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
