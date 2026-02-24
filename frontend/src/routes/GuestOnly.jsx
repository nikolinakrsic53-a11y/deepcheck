import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/auth.store';

export default function GuestOnly() {
  const user = useAuthStore((s) => s.user);

  if (user) return <Navigate to='/' replace />;

  return <Outlet />;
}
