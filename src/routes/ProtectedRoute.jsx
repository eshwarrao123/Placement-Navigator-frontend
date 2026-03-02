import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

/**
 * ProtectedRoute
 *
 * Props:
 *   children   — the protected component to render
 *   allowedRole — string | string[] — required role(s) for this route.
 *                 If omitted, any authenticated user can access.
 *
 * Behaviour:
 *   • Not authenticated  → redirect to /login  (preserves intended URL in state)
 *   • Wrong role         → redirect to /login
 *   • Authenticated + role matches → render children
 */
export default function ProtectedRoute({ children, allowedRole }) {
    const { isAuthenticated, user } = useAuth();
    const location = useLocation();

    // 1. Not logged in
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // 2. Role check (if a role restriction is specified)
    if (allowedRole) {
        const allowed = Array.isArray(allowedRole) ? allowedRole : [allowedRole];
        if (!allowed.includes(user?.role)) {
            return <Navigate to="/login" replace />;
        }
    }

    // 3. Authenticated & role matches → render
    return children;
}
