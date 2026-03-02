import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    RiDashboardLine,
    RiUserLine,
    RiSettings4Line,
    RiBarChartLine,
    RiFileListLine,
} from 'react-icons/ri';
import './Sidebar.css';

const SIDEBAR_ITEMS = [
    { to: '/', icon: RiDashboardLine, label: 'Dashboard' },
    { to: '/analytics', icon: RiBarChartLine, label: 'Analytics' },
    { to: '/reports', icon: RiFileListLine, label: 'Reports' },
    { to: '/profile', icon: RiUserLine, label: 'Profile' },
    { to: '/settings', icon: RiSettings4Line, label: 'Settings' },
];

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-section-label">Navigation</div>
            <nav className="sidebar-nav">
                {SIDEBAR_ITEMS.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) =>
                            `sidebar-nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        <Icon className="sidebar-icon" />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-spacer" />

            <div className="sidebar-footer">
                <div className="sidebar-footer-user">
                    <div className="sidebar-avatar">U</div>
                    <div className="sidebar-user-info">
                        <span className="sidebar-user-name">User Name</span>
                        <span className="sidebar-user-role">Admin</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
