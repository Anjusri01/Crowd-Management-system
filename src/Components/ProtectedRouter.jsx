import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import Loader from '../Common/Loader';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const auth = useAuth();

  if (auth?.loading) {
    return <Loader fullScreen text="Verifying session..." />;
  }

  const isAuthenticated = Boolean(
    auth?.token || localStorage.getItem('accessToken') || localStorage.getItem('token')
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
