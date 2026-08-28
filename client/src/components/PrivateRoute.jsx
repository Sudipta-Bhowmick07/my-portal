import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import Spinner from './Spinner'

export default function PrivateRoute({ roles }) {
  const token = useAuthStore((s) => s.token)
  const user = useAuthStore((s) => s.user)
  const isLoading = useAuthStore((s) => s.isLoading)
  const location = useLocation()

  if (isLoading) return <Spinner fullPage />

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Client-side role check is a UX convenience only — the server enforces
  // the real boundary on every request.
  if (roles && !roles.includes(user?.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
