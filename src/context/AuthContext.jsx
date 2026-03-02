import React, { createContext, useState, useEffect, useCallback } from 'react';

/* ─────────────────────────────────────────────
   AuthContext — frontend-only auth layer
   Persists user session in localStorage.
   ───────────────────────────────────────────── */

const LS_KEY = 'auth_user';

// Shape: { name, email, role }
const INITIAL_STATE = {
    user: null,
    isAuthenticated: false,
};

export const AuthContext = createContext(null);

/**
 * Role → dashboard route map
 */
export const ROLE_ROUTES = {
    student: '/student/dashboard',
    recruiter: '/recruiter/dashboard',
    coordinator: '/coordinator/dashboard',
    admin: '/admin/dashboard',
};

export function AuthProvider({ children }) {
    const [authState, setAuthState] = useState(() => {
        // Auto-load on first render (handles page refresh)
        try {
            const stored = localStorage.getItem(LS_KEY);
            if (stored) {
                const user = JSON.parse(stored);
                return { user, isAuthenticated: true };
            }
        } catch {
            localStorage.removeItem(LS_KEY);
        }
        return INITIAL_STATE;
    });

    /**
     * login({ name, email, role })
     * Stores user in state and localStorage.
     */
    const login = useCallback((userData) => {
        const user = {
            name: userData.name || 'User',
            email: userData.email || '',
            role: userData.role || 'student',
        };
        localStorage.setItem(LS_KEY, JSON.stringify(user));
        setAuthState({ user, isAuthenticated: true });
    }, []);

    /**
     * logout()
     * Clears state and localStorage.
     */
    const logout = useCallback(() => {
        localStorage.removeItem(LS_KEY);
        setAuthState(INITIAL_STATE);
    }, []);

    const value = {
        user: authState.user,
        isAuthenticated: authState.isAuthenticated,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
