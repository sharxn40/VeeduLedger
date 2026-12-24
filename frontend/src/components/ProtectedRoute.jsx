import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { currentUser, userData, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!userData) {
    return (
      <div role="alert" className="flex min-h-screen items-center justify-center p-6 text-center">
        <div className="max-w-md rounded-2xl border border-amber-100 bg-amber-50 p-6">
          <h1 className="text-lg font-bold text-amber-900">We couldn’t load your account</h1>
          <p className="mt-2 text-sm text-amber-800">Please sign out and sign in again. If this continues, contact support.</p>
          <button
            type="button"
            onClick={async () => {
              await logout();
              window.location.assign('/login');
            }}
            className="mt-4 rounded-xl bg-amber-900 px-4 py-2 text-sm font-bold text-white hover:bg-amber-800"
          >
            Sign out and retry
          </button>
        </div>
      </div>
    );
  }

  if (allowedRoles.length > 0 && userData && !allowedRoles.includes(userData.role)) {
    if (userData.role === 'admin') return <Navigate to="/admin" replace />;
    if (userData.role === 'tenant') return <Navigate to="/tenant" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
