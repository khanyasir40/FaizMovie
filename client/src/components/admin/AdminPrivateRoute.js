import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../../context/admin/AdminContext';

const AdminPrivateRoute = ({ children }) => {
  const { isAuthenticated, loading, loadAdmin } = useAdmin();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      loadAdmin();
    }
  }, [isAuthenticated, loading, loadAdmin]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/admin/login" state={{ from: location }} replace />;
};

export default AdminPrivateRoute;