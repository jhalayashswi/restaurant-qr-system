
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { UserRole } from '../../types';
import Spinner from './Spinner';

interface ProtectedRouteProps {
  // FIX: Replaced JSX.Element with React.ReactElement to fix "Cannot find namespace 'JSX'" error.
  children: React.ReactElement;
  roles: UserRole[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, roles }) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><Spinner /></div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    // Redirect to the appropriate dashboard based on role
    if(user.role === UserRole.STAFF){
        return <Navigate to="/staff/dashboard" replace />;
    }
    if(user.role === UserRole.ADMIN){
        return <Navigate to="/admin/dashboard" replace />;
    }
    if(user.role === UserRole.CUSTOMER){
        return <Navigate to="/" replace />; 
    }
    // Default fallback if role is unrecognized
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
