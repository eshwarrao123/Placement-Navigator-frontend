import React from 'react';
import {
    RiGroupLine,
    RiBarChartLine,
    RiDashboardLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';

const STATS = [
    { label: 'Total Users', value: '1,240', meta: '+52 this month', bg: '#F3E8FF', color: '#6D28D9', icon: RiGroupLine },
    { label: 'Active Companies', value: '87', meta: '5 new', bg: '#DBEAFE', color: '#1D4ED8', icon: RiDashboardLine },
    { label: 'Placements (YTD)', value: '430', meta: '↑ 18% vs last yr', bg: '#D1FAE5', color: '#065F46', icon: RiBarChartLine },
];

export default function AdminDashboard() {
    const { user } = useAuth();

    return (
        <DashboardLayout>
            <div className="dash-welcome-card">
                <span className="dash-role-badge">Admin Portal</span>
                <h2 className="dash-welcome-title">Admin Console — {user?.name} 🛡️</h2>
                <p className="dash-welcome-subtitle">
                    Full system access. Manage users, roles, companies, and platform-wide analytics.
                </p>
            </div>

            <div className="dash-stats">
                {STATS.map(({ label, value, meta, bg, color, icon: Icon }) => (
                    <div className="dash-stat-card" key={label}>
                        <div className="dash-stat-icon-wrap" style={{ background: bg, color }}>
                            <Icon />
                        </div>
                        <p className="dash-stat-label">{label}</p>
                        <p className="dash-stat-value">{value}</p>
                        <p className="dash-stat-meta">{meta}</p>
                    </div>
                ))}
            </div>

            <div className="card">
                <h3 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-lg)', color: 'var(--color-text-primary)' }}>
                    Recent User Registrations
                </h3>
                {[
                    { name: 'Arjun Mehta', role: 'student', email: 'arjun@college.edu' },
                    { name: 'TechCorp HR', role: 'recruiter', email: 'hr@techcorp.com' },
                    { name: 'Priya Sharma', role: 'coordinator', email: 'priya@placement.edu' },
                ].map(({ name, role, email }) => (
                    <div key={email} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: 'var(--space-4) 0', borderBottom: '1px solid var(--color-border)'
                    }}>
                        <div>
                            <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-text-primary)' }}>{name}</p>
                            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{email}</p>
                        </div>
                        <span className={`dl-role-tag dl-role-${role}`} style={{ padding: '2px 12px', marginBottom: 0 }}>{role}</span>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
}
