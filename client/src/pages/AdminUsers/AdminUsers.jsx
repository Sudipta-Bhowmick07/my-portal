import { useEffect, useState } from 'react'
import { listUsers, changeUserRole, setUserActive } from '../../api/users'
import { useAuthStore } from '../../store/useAuthStore'
import { useDebounce } from '../../hooks/useDebounce'
import Spinner from '../../components/Spinner'
import ErrorState from '../../components/ErrorState'
import EmptyState from '../../components/EmptyState'
import styles from './AdminUsers.module.css'

export default function AdminUsers() {
  const currentUser = useAuthStore((s) => s.user)
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search)

  useEffect(() => { setPage(1) }, [debouncedSearch])

  const load = () => {
    setLoading(true)
    setError(null)
    listUsers({ page, limit: 20, search: debouncedSearch || undefined })
      .then(({ data }) => setData(data))
      .catch((err) => setError(err.response?.data?.message ?? 'Failed to load users'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [page, debouncedSearch])

  const handleRoleToggle = async (user) => {
    const nextRole = user.role === 'admin' ? 'user' : 'admin'
    try {
      await changeUserRole(user._id, nextRole)
      load()
    } catch (err) {
      window.alert(err.response?.data?.message ?? 'Failed to change role')
    }
  }

  const handleActiveToggle = async (user) => {
    const makingActive = !user.isActive
    if (!makingActive) {
      const confirmed = window.confirm(
        'Deactivate this user? They will no longer be able to log in.'
      )
      if (!confirmed) return
    }
    try {
      await setUserActive(user._id, makingActive)
      load()
    } catch (err) {
      window.alert(err.response?.data?.message ?? 'Failed to update user status')
    }
  }

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Users</h1>
        <p className={styles.subtitle}>{data.total} total · admin only</p>
      </div>

      <input
        className={styles.toolbar}
        type="search"
        placeholder="Search by name or email…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <Spinner />}
      {!loading && error && <ErrorState message={error} onRetry={load} />}
      {!loading && !error && data.items.length === 0 && (
        <EmptyState message="No users match your search." />
      )}

      {!loading && !error && data.items.length > 0 && (
        <div className="card">
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'role-admin' : ''}`}>{u.role}</span>
                  </td>
                  <td>{u.isActive ? 'Active' : 'Deactivated'}</td>
                  <td>
                    <div className={styles.actions}>
                      <button
                        className="btn-secondary"
                        disabled={u._id === currentUser?.id}
                        title={u._id === currentUser?.id ? "You can't change your own role" : ''}
                        onClick={() => handleRoleToggle(u)}
                      >
                        Make {u.role === 'admin' ? 'user' : 'admin'}
                      </button>
                      <button
                        className={u.isActive ? 'btn-danger' : 'btn-secondary'}
                        disabled={u._id === currentUser?.id && u.isActive}
                        title={
                          u._id === currentUser?.id && u.isActive
                            ? "You can't deactivate your own account"
                            : ''
                        }
                        onClick={() => handleActiveToggle(u)}
                      >
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && !error && data.pages > 1 && (
        <div className={styles.pagination}>
          <button className="btn-secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </button>
          <span>Page {data.page} of {data.pages}</span>
          <button className="btn-secondary" disabled={page >= data.pages} onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  )
}
