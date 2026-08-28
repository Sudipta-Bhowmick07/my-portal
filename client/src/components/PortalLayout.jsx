import { NavLink, Outlet } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import styles from './PortalLayout.module.css'

export default function PortalLayout() {
  const user = useAuthStore((s) => s.user)
  const signOut = useAuthStore((s) => s.signOut)

  const initials = user?.name
    ?.split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const linkClass = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.brandMark} />
          my-portal
        </div>

        <nav className={styles.nav}>
          <NavLink to="/" end className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/projects" className={linkClass}>
            Projects
          </NavLink>
          <NavLink to="/profile" className={linkClass}>
            Profile
          </NavLink>

          {user?.role === 'admin' && (
            <>
              <div className={styles.navDivider}>Admin</div>
              <NavLink to="/admin/users" className={linkClass}>
                Users
              </NavLink>
            </>
          )}
        </nav>

        <div className={styles.footer}>
          <div className={styles.userRow}>
            <div className={styles.avatar}>{initials}</div>
            <div>
              <div className={styles.userName}>{user?.name}</div>
              <div className={styles.userEmail}>{user?.email}</div>
            </div>
          </div>
          <button className="btn-secondary" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
