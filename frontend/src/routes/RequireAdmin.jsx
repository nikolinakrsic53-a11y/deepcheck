import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';

export default function RequireAdmin() {
  const user = useAuthStore((s) => s.user);

  if (!user) return <Navigate to='/login' replace />;
  if (user.role !== 'ADMIN') return <Navigate to='/' replace />;

  return <Outlet />;
}
