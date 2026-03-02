import React from 'react';
import {
    RiGroupLine,
    RiCalendarLine,
    RiDashboardLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';

const STATS = [
    { label: 'Registered Students', value: '320', meta: '12 new this month', bg: '#FEF3C7', color: '#92400E', icon: RiGroupLine },
    { label: 'Companies Registered', value: '45', meta: '3 new this month', bg: '#DBEAFE', color: '#1D4ED8', icon: RiDashboardLine },
    { label: 'Upcoming Drives', value: '7', meta: 'Next: Monday', bg: '#D1FAE5', color: '#065F46', icon: RiCalendarLine },
];

export default function CoordinatorDashboard() {
    const { user } = useAuth();

    return (
        <DashboardLayout>
            <div className="dash-welcome-card">
                <span className="dash-role-badge">Coordinator Portal</span>
                <h2 className="dash-welcome-title">Hello, {user?.name}! 📋</h2>
                <p className="dash-welcome-subtitle">
                    Oversee placement drives, manage registered students and companies, and track placement progress.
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
                    Upcoming Placement Drives
                </h3>
                {[
                    { company: 'Google — SWE Internship', date: 'Mon, Mar 3' },
                    { company: 'Microsoft — Full-Time', date: 'Wed, Mar 5' },
                    { company: 'Amazon — Data Science', date: 'Fri, Mar 7' },
                ].map(({ company, date }) => (
                    <div key={company} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: 'var(--space-4) 0', borderBottom: '1px solid var(--color-border)'
                    }}>
                        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{company}</span>
                        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{date}</span>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
}
