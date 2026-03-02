import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    RiMailLine,
    RiLockPasswordLine,
    RiEyeLine,
    RiEyeOffLine,
    RiFlashlightFill,
    RiUserLine,
    RiArrowDownSLine,
} from 'react-icons/ri';
import { useAuth } from '../hooks/useAuth';
import { ROLE_ROUTES } from '../context/AuthContext';
import './AuthPages.css';

const ROLES = [
    { value: 'student', label: '🎓 Student' },
    { value: 'recruiter', label: '🏢 Recruiter' },
    { value: 'coordinator', label: '📋 Coordinator' },
    { value: 'admin', label: '🛡️ Admin' },
];

// Fake credentials per role (frontend only — no backend)
const FAKE_USERS = {
    student: { name: 'Alex Student', email: 'student@demo.com' },
    recruiter: { name: 'Jamie Recruiter', email: 'recruiter@demo.com' },
    coordinator: { name: 'Morgan Coordinator', email: 'coordinator@demo.com' },
    admin: { name: 'Admin User', email: 'admin@demo.com' },
};

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({ email: '', password: '', role: 'student' });
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Basic validation
        if (!form.email || !form.password) {
            setError('Please fill in all fields.');
            return;
        }

        setLoading(true);

        // Simulate async (200 ms delay)
        setTimeout(() => {
            const fakeUser = FAKE_USERS[form.role];

            // Call login — stores user in context + localStorage
            login({
                name: fakeUser.name,
                email: form.email || fakeUser.email,
                role: form.role,
            });

            // Redirect: back to intended page (if any) or role dashboard
            const intendedPath = location.state?.from?.pathname;
            const destination = intendedPath || ROLE_ROUTES[form.role];
            navigate(destination, { replace: true });
            setLoading(false);
        }, 200);
    };

    return (
        <div className="auth-page">
            <div className="auth-card card card-lg">
                {/* Logo */}
                <div className="auth-logo flex-center">
                    <RiFlashlightFill className="auth-logo-icon" />
                    <span className="auth-logo-text">Placement Navigator</span>
                </div>

                <div className="auth-header">
                    <h2 className="auth-title">Welcome back</h2>
                    <p className="auth-subtitle">Sign in to your account</p>
                </div>

                {error && (
                    <div className="auth-error-banner">
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    {/* Role Selector */}
                    <div className="input-group">
                        <label className="input-label">Select Role</label>
                        <div className="input-icon-wrap">
                            <RiUserLine className="input-icon" />
                            <select
                                name="role"
                                value={form.role}
                                onChange={handleChange}
                                className="input-field input-with-icon input-select"
                            >
                                {ROLES.map(({ value, label }) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                            <RiArrowDownSLine className="input-select-arrow" />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="input-group">
                        <label className="input-label">Email address</label>
                        <div className="input-icon-wrap">
                            <RiMailLine className="input-icon" />
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="input-field input-with-icon"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="input-group">
                        <div className="flex-between">
                            <label className="input-label">Password</label>
                            <a href="#" className="auth-link text-sm">Forgot password?</a>
                        </div>
                        <div className="input-icon-wrap">
                            <RiLockPasswordLine className="input-icon" />
                            <input
                                type={showPass ? 'text' : 'password'}
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                className="input-field input-with-icon input-with-icon-end"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                className="input-eye-toggle"
                                onClick={() => setShowPass(!showPass)}
                                aria-label="Toggle password"
                            >
                                {showPass ? <RiEyeOffLine /> : <RiEyeLine />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn-primary btn-lg auth-btn"
                        disabled={loading}
                    >
                        {loading ? 'Signing in…' : 'Sign In'}
                    </button>
                </form>

                {/* Demo hint */}
                <div className="auth-demo-hint">
                    <span>Demo: select any role and enter any email + password</span>
                </div>

                <p className="auth-footer-text">
                    Don&apos;t have an account?{' '}
                    <Link to="/register" className="auth-link font-semibold">Create one</Link>
                </p>
            </div>
        </div>
    );
}
