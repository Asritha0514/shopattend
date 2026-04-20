import { Navigate } from 'react-router-dom';
import { getSession } from '../utils/storage';

const ProtectedRoute = ({ children, allowedRole }) => {
  const session = getSession();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && session.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
