import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { RiMenuLine, RiFlashlightFill } from 'react-icons/ri';
import './Navbar.css';

const NAV_LINKS = [
    { to: '/', label: 'Home' },
    { to: '/#features', label: 'Features' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    // Simple scroll to top or ID if it's a hash link
    const handleNavClick = (e, to) => {
        setMenuOpen(false);
        if (to.startsWith('/#')) {
            const id = to.replace('/#', '');
            const element = document.getElementById(id);
            if (element) {
                e.preventDefault();
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <header className={`navbar ${menuOpen ? 'navbar-mobile-active' : ''}`}>
            <div className="navbar-container">
                {/* ── Left: Logo ── */}
                <Link to="/" className="navbar-logo" onClick={(e) => handleNavClick(e, '/')}>
                    <RiFlashlightFill className="navbar-logo-icon" />
                    <span className="navbar-logo-text">Placement Navigator</span>
                </Link>

                {/* ── Center: Links ── */}
                <nav className="navbar-links hide-mobile">
                    {NAV_LINKS.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={(e) => handleNavClick(e, to)}
                            className={({ isActive }) =>
                                `navbar-link ${isActive && to === '/' ? 'navbar-link--active' : ''}`
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* ── Right: CTA ── */}
                <div className="navbar-cta hide-mobile">
                    <Link to="/login" className="navbar-btn-ghost">Login</Link>
                    <Link to="/register" className="navbar-btn-primary">Get Started</Link>
                </div>

                {/* ── Mobile Menu Toggle ── */}
                <button
                    className="navbar-mobile-toggle show-mobile"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <RiMenuLine size={24} className={`hamburger-icon ${menuOpen ? 'rotate' : ''}`} />
                </button>
            </div>

            {/* ── Mobile Dropdown ── */}
            {menuOpen && (
                <div className="navbar-mobile-menu">
                    <div className="navbar-mobile-links">
                        {NAV_LINKS.map(({ to, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                onClick={(e) => handleNavClick(e, to)}
                                className={({ isActive }) =>
                                    `navbar-mobile-link ${isActive && to === '/' ? 'navbar-mobile-link--active' : ''}`
                                }
                            >
                                {label}
                            </NavLink>
                        ))}
                    </div>
                    <div className="navbar-mobile-cta">
                        <Link to="/login" className="navbar-btn-ghost mobile-cta-btn" onClick={() => setMenuOpen(false)}>Login</Link>
                        <Link to="/register" className="navbar-btn-primary mobile-cta-btn" onClick={() => setMenuOpen(false)}>Get Started</Link>
                    </div>
                </div>
            )}
        </header>
    );
}
