import React, { useState, useRef, useEffect, createContext, useContext } from 'react';
import { NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../context/NotificationsContext';
import {
    // Common
    RiDashboardLine,
    RiUserLine,
    RiMenuLine,
    RiCloseLine,
    RiArrowLeftSLine,
    RiArrowRightSLine,
    RiNotification3Line,
    RiLogoutBoxLine,
    RiSettings4Line,
    RiFlashlightFill,
    RiArrowDownSLine,
    // Student
    RiBriefcaseLine,
    RiFileTextLine,
    RiBookOpenLine,
    RiCodeBoxLine,
    RiVideoLine,
    // Recruiter
    RiBuildingLine,
    RiAddCircleLine,
    RiGroupLine,
    RiCalendarCheckLine,
    // Coordinator
    RiCheckboxCircleLine,
    RiFileListLine,
    RiBarChartLine,
    // Admin
    RiShieldCheckLine,
    RiPulseLine,
} from 'react-icons/ri';
import './DashboardLayout.css';

/* ─────────────────────────────────────────
   Role → nav config
──────────────────────────────────────────*/
const ROLE_NAV = {
    student: [
        { icon: RiDashboardLine, label: 'Dashboard', href: '/student/dashboard' },
        { icon: RiUserLine, label: 'Profile', href: '/student/profile' },
        { icon: RiBriefcaseLine, label: 'Jobs', href: '/student/jobs' },
        { icon: RiFileTextLine, label: 'Applications', href: '/student/applications' },
        { icon: RiBookOpenLine, label: 'Aptitude Practice', href: '/student/aptitude' },
        { icon: RiCodeBoxLine, label: 'Coding Practice', href: '/student/coding' },
        { icon: RiVideoLine, label: 'Mock Interviews', href: '/student/mock-interviews' },
    ],
    recruiter: [
        { icon: RiDashboardLine, label: 'Dashboard', href: '/recruiter/dashboard' },
        { icon: RiBuildingLine, label: 'Company Profile', href: '/recruiter/company' },
        { icon: RiAddCircleLine, label: 'Post Job', href: '/recruiter/post' },
        { icon: RiGroupLine, label: 'Candidates', href: '/recruiter/candidates' },
        { icon: RiCalendarCheckLine, label: 'Interviews', href: '/recruiter/interviews' },
    ],
    coordinator: [
        { icon: RiDashboardLine, label: 'Dashboard', href: '/coordinator/dashboard' },
        { icon: RiCheckboxCircleLine, label: 'Recruiter Approvals', href: '/coordinator/approvals' },
        { icon: RiBriefcaseLine, label: 'Placement Drives', href: '/coordinator/drives' },
        { icon: RiFileListLine, label: 'Reports', href: '/coordinator/reports' },
    ],
    admin: [
        { icon: RiDashboardLine, label: 'Dashboard', href: '/admin/dashboard' },
        { icon: RiGroupLine, label: 'Manage Users', href: '/admin/users' },
        { icon: RiBarChartLine, label: 'Analytics', href: '/admin/analytics' },
        { icon: RiBarChartLine, label: 'Database', href: '/admin/database' },
        { icon: RiPulseLine, label: 'System Monitor', href: '/admin/monitor' },
    ],
};

/* ─────────────────────────────────────────
   Derive page title from pathname
──────────────────────────────────────────*/
function getPageTitle(pathname, role) {
    const items = ROLE_NAV[role] || [];
    const match = items.find(n => n.href === pathname);
    if (match) return match.label;
    // Fallback: convert last segment
    const seg = pathname.split('/').filter(Boolean).pop() || 'dashboard';
    return seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' ');
}

/* ─────────────────────────────────────────
   Time helper
──────────────────────────────────────────*/
function timeAgo(isoStr) {
    const diff = Date.now() - new Date(isoStr).getTime();
    const s = Math.round(diff / 1000);
    if (s < 60) return 'just now';
    const m = Math.round(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.round(m / 60);
    if (h < 24) return `${h}h ago`;
    const d = Math.round(h / 24);
    if (d < 7) return `${d}d ago`;
    return new Date(isoStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

/* ─────────────────────────────────────────
   DashboardLayout
──────────────────────────────────────────*/
const LayoutContext = createContext(false);

export default function DashboardLayout({ children }) {
    const isNested = useContext(LayoutContext);

    // If this DashboardLayout is being rendered inside another DashboardLayout,
    // we bypass the shell rendering to prevent infinite/duplicate layouts.
    if (isNested) {
        return <>{children || <Outlet />}</>;
    }

    return (
        <LayoutContext.Provider value={true}>
            <DashboardLayoutInner>{children || <Outlet />}</DashboardLayoutInner>
        </LayoutContext.Provider>
    );
}

function DashboardLayoutInner({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Desktop: collapsed = icons-only  |  Mobile: mobileOpen = overlay visible
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdown] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const dropdownRef = useRef(null);
    const notifRef = useRef(null);

    const { notifications, unreadCount, markRead, markAllRead } = useNotifications();

    const role = user?.role || 'student';
    const navItems = ROLE_NAV[role] || [];
    const pageTitle = getPageTitle(location.pathname, role);

    const initials = user?.name
        ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
        : 'U';

    /* Close both dropdowns on outside click */
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdown(false);
            if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    /* Close mobile overlay on route change */
    useEffect(() => {
        setMobileOpen(false);
    }, [location.pathname]);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className={`dl-shell ${collapsed ? 'dl-collapsed' : ''} ${mobileOpen ? 'dl-mobile-open' : ''}`}>

            {/* ── Mobile Overlay Backdrop ── */}
            {mobileOpen && (
                <div className="dl-backdrop" onClick={() => setMobileOpen(false)} />
            )}

            {/* ════════════════════════════════
          SIDEBAR
      ════════════════════════════════ */}
            <aside className="dl-sidebar">
                {/* Sidebar Header */}
                <div className="dl-sidebar-header">
                    <NavLink to="/" className="dl-logo" tabIndex={collapsed ? -1 : 0}>
                        <RiFlashlightFill className="dl-logo-icon" />
                        <span className="dl-logo-text">Placement Navigator</span>
                    </NavLink>
                    {/* Desktop collapse toggle */}
                    <button
                        className="dl-collapse-btn"
                        onClick={() => setCollapsed(c => !c)}
                        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        {collapsed ? <RiArrowRightSLine /> : <RiArrowLeftSLine />}
                    </button>
                </div>

                {/* Role badge */}
                {!collapsed && (
                    <div className={`dl-role-tag dl-role-${role}`}>
                        {role.charAt(0).toUpperCase() + role.slice(1)} Portal
                    </div>
                )}

                {/* Nav Items */}
                <nav className="dl-nav">
                    <p className="dl-nav-section-label">
                        {collapsed ? '·' : 'Menu'}
                    </p>
                    {navItems.map(({ icon: Icon, label, href }) => (
                        <NavLink
                            key={href}
                            to={href}
                            end={href.endsWith('dashboard')}
                            className={({ isActive }) =>
                                `dl-nav-item${isActive ? ' dl-nav-item--active' : ''}`
                            }
                        >
                            <Icon className="dl-nav-icon" aria-hidden="true" />
                            <span className="dl-nav-label">{label}</span>
                            {/* Tooltip for collapsed mode */}
                            <span className="dl-tooltip">{label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Sidebar Footer — user card */}
                <div className="dl-sidebar-footer">
                    <div className="dl-sidebar-user">
                        <div className={`dl-avatar dl-avatar-${role}`}>{initials}</div>
                        <div className="dl-sidebar-user-info">
                            <span className="dl-sidebar-user-name">{user?.name}</span>
                            <span className="dl-sidebar-user-email">{user?.email}</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* ════════════════════════════════
          MAIN COLUMN (topnav + content)
      ════════════════════════════════ */}
            <div className="dl-main-col">

                {/* ── Top Navbar ── */}
                <header className="dl-topnav">
                    <div className="dl-topnav-left">
                        {/* Mobile hamburger */}
                        <button
                            className="dl-mobile-menu-btn"
                            onClick={() => setMobileOpen(o => !o)}
                            aria-label="Toggle sidebar"
                        >
                            {mobileOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
                        </button>

                        {/* Page title */}
                        <h1 className="dl-page-title">{pageTitle}</h1>
                    </div>

                    <div className="dl-topnav-right">
                        {/* Notifications */}
                        <div className="dl-notif-wrap" ref={notifRef}>
                            <button
                                className="dl-icon-btn"
                                aria-label="Notifications"
                                onClick={() => setNotifOpen(o => !o)}
                            >
                                <RiNotification3Line size={20} />
                                {unreadCount > 0 && (
                                    <span className="dl-notif-badge" aria-label={`${unreadCount} unread`}>
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                )}
                            </button>

                            {notifOpen && (
                                <div className="dl-notif-dropdown">
                                    <div className="dl-notif-hdr">
                                        <span className="dl-notif-hdr-title">Notifications</span>
                                        {unreadCount > 0 && (
                                            <button className="dl-notif-mark-all" onClick={markAllRead}>
                                                Mark all read
                                            </button>
                                        )}
                                    </div>

                                    <div className="dl-notif-list">
                                        {notifications.slice(0, 5).length === 0 ? (
                                            <p className="dl-notif-empty">No notifications</p>
                                        ) : (
                                            notifications.slice(0, 5).map(n => (
                                                <button
                                                    key={n.id}
                                                    className={`dl-notif-item dl-notif-item--${n.type} ${n.read ? 'dl-notif-item--read' : ''}`}
                                                    onClick={() => markRead(n.id)}
                                                >
                                                    <div className="dl-notif-item-body">
                                                        <span className="dl-notif-item-title">{n.title}</span>
                                                        <span className="dl-notif-item-msg">{n.message}</span>
                                                        <span className="dl-notif-item-time">{timeAgo(n.time)}</span>
                                                    </div>
                                                    {!n.read && <span className="dl-notif-dot-sm" />}
                                                </button>
                                            ))
                                        )}
                                    </div>

                                    <div className="dl-notif-footer">
                                        <button
                                            className="dl-notif-view-all"
                                            onClick={() => { setNotifOpen(false); navigate('/student/notifications'); }}
                                        >
                                            View all notifications →
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* User Dropdown */}
                        <div className="dl-user-dropdown-wrap" ref={dropdownRef}>
                            <button
                                className="dl-user-btn"
                                onClick={() => setDropdown(o => !o)}
                                aria-haspopup="true"
                                aria-expanded={dropdownOpen}
                            >
                                <div className={`dl-avatar dl-avatar-${role}`}>{initials}</div>
                                <span className="dl-user-btn-name hide-mobile">{user?.name}</span>
                                <RiArrowDownSLine
                                    className={`dl-dropdown-chevron ${dropdownOpen ? 'rotated' : ''}`}
                                    size={16}
                                />
                            </button>

                            {dropdownOpen && (
                                <div className="dl-dropdown" role="menu">
                                    <div className="dl-dropdown-header">
                                        <p className="dl-dropdown-name">{user?.name}</p>
                                        <p className="dl-dropdown-email">{user?.email}</p>
                                        <span className={`dl-dropdown-role dl-role-${role}`}>
                                            {role}
                                        </span>
                                    </div>
                                    <div className="dl-dropdown-divider" />
                                    <button
                                        className="dl-dropdown-item"
                                        role="menuitem"
                                        onClick={() => { setDropdown(false); navigate(`/${role}/profile`); }}
                                    >
                                        <RiUserLine /> Profile
                                    </button>
                                    <button
                                        className="dl-dropdown-item"
                                        role="menuitem"
                                        onClick={() => { setDropdown(false); navigate(`/${role}/settings`); }}
                                    >
                                        <RiSettings4Line /> Settings
                                    </button>
                                    <div className="dl-dropdown-divider" />
                                    <button
                                        className="dl-dropdown-item dl-dropdown-item--danger"
                                        role="menuitem"
                                        onClick={handleLogout}
                                    >
                                        <RiLogoutBoxLine /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* ── Page Content ── */}
                <main className="dl-content">
                    {children}
                </main>
            </div>
        </div>
    );
}
