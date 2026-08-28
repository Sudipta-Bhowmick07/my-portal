import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/useAuthStore'
import styles from './Login.module.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const signIn = useAuthStore((s) => s.signIn)
  const navigate = useNavigate()
  const location = useLocation()

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!form.email.includes('@')) next.email = 'Enter a valid email'
    if (form.password.length < 1) next.password = 'Enter your password'
    setErrors(next)
    if (Object.keys(next).length) return

    setSubmitting(true)
    try {
      await signIn(form)
      navigate(location.state?.from?.pathname ?? '/', { replace: true })
    } catch (err) {
      setErrors({ form: err.response?.data?.message ?? 'Sign in failed' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <div className={`card ${styles.panel}`}>
        <div className={styles.brand}>
          <span className={styles.brandMark} />
          my-portal
        </div>
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.subtitle}>Welcome back — enter your details below.</p>

        <form onSubmit={handleSubmit} noValidate>
          {errors.form && <div className={styles.formError}>{errors.form}</div>}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <p className={styles.fieldError}>{errors.email}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <p className={styles.fieldError}>{errors.password}</p>}
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className={styles.foot}>
          No account? <Link to="/register">Create one</Link>
        </p>

        <div className={styles.seedHint}>
          Seeded logins (after `npm run seed`):<br />
          admin@example.com / Password123!<br />
          user@example.com / Password123!
        </div>
      </div>
    </div>
  )
}
