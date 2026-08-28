import { useEffect, useState } from 'react'
import { listProjects, createProject, deleteProject, updateProject } from '../../api/projects'
import { useDebounce } from '../../hooks/useDebounce'
import Spinner from '../../components/Spinner'
import ErrorState from '../../components/ErrorState'
import EmptyState from '../../components/EmptyState'
import styles from './Projects.module.css'

export default function Projects() {
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search)

  const [newProject, setNewProject] = useState({ name: '', description: '' })
  const [creating, setCreating] = useState(false)
  const [createError, setCreateError] = useState(null)

  useEffect(() => { setPage(1) }, [debouncedSearch])

  const load = () => {
    let cancelled = false
    setLoading(true)
    setError(null)

    listProjects({ page, limit: 10, search: debouncedSearch || undefined })
      .then(({ data }) => { if (!cancelled) setData(data) })
      .catch((err) => {
        if (!cancelled) setError(err.response?.data?.message ?? 'Failed to load projects')
      })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }

  useEffect(load, [page, debouncedSearch])

  const handleCreate = async (e) => {
    e.preventDefault()
    setCreateError(null)
    if (newProject.name.trim().length < 2) {
      setCreateError('Project name must be at least 2 characters')
      return
    }
    setCreating(true)
    try {
      await createProject(newProject)
      setNewProject({ name: '', description: '' })
      setPage(1)
      load()
    } catch (err) {
      setCreateError(err.response?.data?.message ?? 'Failed to create project')
    } finally {
      setCreating(false)
    }
  }

  const handleArchiveToggle = async (project) => {
    const nextStatus = project.status === 'active' ? 'archived' : 'active'
    await updateProject(project._id, { status: nextStatus })
    load()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project? This cannot be undone.')) return
    await deleteProject(id)
    load()
  }

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Projects</h1>
          <p className={styles.subtitle}>{data.total} total</p>
        </div>
      </div>

      <form className={`card ${styles.newForm}`} style={{ padding: 14 }} onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="New project name"
          value={newProject.name}
          onChange={(e) => setNewProject((f) => ({ ...f, name: e.target.value }))}
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={newProject.description}
          onChange={(e) => setNewProject((f) => ({ ...f, description: e.target.value }))}
        />
        <button type="submit" className="btn-primary" disabled={creating}>
          {creating ? 'Adding…' : 'Add project'}
        </button>
      </form>
      {createError && (
        <p style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 14 }}>{createError}</p>
      )}

      <div className={styles.toolbar}>
        <input
          className={styles.search}
          type="search"
          placeholder="Search projects…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <Spinner />}
      {!loading && error && <ErrorState message={error} onRetry={load} />}
      {!loading && !error && data.items.length === 0 && (
        <EmptyState message="No projects match your search." />
      )}
      {!loading && !error && data.items.length > 0 && (
        <div className={styles.list}>
          {data.items.map((p) => (
            <div key={p._id} className={`card ${styles.row}`}>
              <div>
                <div className={styles.rowName}>{p.name}</div>
                {p.description && <div className={styles.rowDesc}>{p.description}</div>}
              </div>
              <div className={styles.rowMeta}>
                <span className="badge">{p.status}</span>
                <button className="btn-secondary" onClick={() => handleArchiveToggle(p)}>
                  {p.status === 'active' ? 'Archive' : 'Reactivate'}
                </button>
                <button className="btn-danger" onClick={() => handleDelete(p._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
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
