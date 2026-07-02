import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * AdminRoute — membatasi akses halaman hanya untuk user berperan 'admin'.
 * User biasa yang mencoba masuk akan diarahkan kembali ke beranda.
 */
export default function AdminRoute({ children }) {
  const { user, isAdmin } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}