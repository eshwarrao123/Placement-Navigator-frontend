import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    RiUserLine,
    RiMailLine,
    RiLockPasswordLine,
    RiEyeLine,
    RiEyeOffLine,
    RiFlashlightFill,
} from 'react-icons/ri';
import './AuthPages.css';

export default function RegisterPage() {
    const [showPass, setShowPass] = useState(false);

    return (
        <div className="auth-page">
            <div className="auth-card card card-lg">
                {/* Logo */}
                <div className="auth-logo flex-center">
                    <RiFlashlightFill className="auth-logo-icon" />
                    <span className="auth-logo-text">Placement Navigator</span>
                </div>

                <div className="auth-header">
                    <h2 className="auth-title">Create your account</h2>
                    <p className="auth-subtitle">Start building for free today</p>
                </div>

                <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="input-group">
                        <label className="input-label">Full name</label>
                        <div className="input-icon-wrap">
                            <RiUserLine className="input-icon" />
                            <input
                                type="text"
                                className="input-field input-with-icon"
                                placeholder="Jane Doe"
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Email address</label>
                        <div className="input-icon-wrap">
                            <RiMailLine className="input-icon" />
                            <input
                                type="email"
                                className="input-field input-with-icon"
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <div className="input-icon-wrap">
                            <RiLockPasswordLine className="input-icon" />
                            <input
                                type={showPass ? 'text' : 'password'}
                                className="input-field input-with-icon input-with-icon-end"
                                placeholder="Min. 8 characters"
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

                    <button type="submit" className="btn-primary btn-lg auth-btn">
                        Create Account
                    </button>
                </form>

                <p className="auth-footer-text">
                    Already have an account?{' '}
                    <Link to="/login" className="auth-link font-semibold">Sign in</Link>
                </p>

                <p className="auth-terms">
                    By creating an account, you agree to our{' '}
                    <a href="#" className="auth-link">Terms of Service</a> and{' '}
                    <a href="#" className="auth-link">Privacy Policy</a>.
                </p>
            </div>
        </div>
    );
}
