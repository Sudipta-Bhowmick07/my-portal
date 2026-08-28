import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/useAuthStore'
import styles from '../Login/Login.module.css'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const signUp = useAuthStore((s) => s.signUp)
  const navigate = useNavigate()

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your name'
    if (!form.email.includes('@')) next.email = 'Enter a valid email'
    if (form.password.length < 8) next.password = 'Minimum 8 characters'
    setErrors(next)
    if (Object.keys(next).length) return

    setSubmitting(true)
    try {
      await signUp(form)
      navigate('/', { replace: true })
    } catch (err) {
      setErrors({ form: err.response?.data?.message ?? 'Registration failed' })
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
        <h1 className={styles.title}>Create an account</h1>
        <p className={styles.subtitle}>Takes less than a minute.</p>

        <form onSubmit={handleSubmit} noValidate>
          {errors.form && <div className={styles.formError}>{errors.form}</div>}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="name">Name</label>
            <input id="name" name="name" type="text" value={form.name} onChange={handleChange} />
            {errors.name && <p className={styles.fieldError}>{errors.name}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} />
            {errors.email && <p className={styles.fieldError}>{errors.email}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={handleChange} />
            {errors.password && <p className={styles.fieldError}>{errors.password}</p>}
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className={styles.foot}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
