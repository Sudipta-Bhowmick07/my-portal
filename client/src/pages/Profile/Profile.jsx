import { useEffect, useState } from 'react'
import { getProfile, updateProfile } from '../../api/users'
import { useAuthStore } from '../../store/useAuthStore'
import Spinner from '../../components/Spinner'
import ErrorState from '../../components/ErrorState'
import styles from './Profile.module.css'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [saved, setSaved] = useState(false)

  const load = () => {
    setLoading(true)
    setError(null)
    getProfile()
      .then(({ data }) => { setProfile(data); setName(data.name) })
      .catch((err) => setError(err.response?.data?.message ?? 'Failed to load profile'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaveError(null)
    setSaved(false)
    if (name.trim().length < 2) {
      setSaveError('Name must be at least 2 characters')
      return
    }
    setSaving(true)
    try {
      const { data } = await updateProfile({ name: name.trim() })
      setProfile(data)
      setSaved(true)
    } catch (err) {
      setSaveError(err.response?.data?.message ?? 'Failed to save changes')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={load} />

  return (
    <div>
      <h1 className={styles.title}>Profile</h1>

      <div className={`card ${styles.panel}`}>
        <form onSubmit={handleSubmit} noValidate>
          {saveError && <p className={styles.error}>{saveError}</p>}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="name">Name</label>
            <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <div className={styles.readonly}>{profile.email}</div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Role</label>
            <div>
              <span className={`badge ${profile.role === 'admin' ? 'role-admin' : ''}`}>
                {profile.role}
              </span>
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
          {saved && <p className={styles.success}>Profile updated.</p>}
        </form>
      </div>
    </div>
  )
}
