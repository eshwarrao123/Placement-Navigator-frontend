import React from 'react';
import {
    RiBriefcaseLine,
    RiFileTextLine,
    RiBookOpenLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';

const STATS = [
    { label: 'Applications Sent', value: '12', meta: '+3 this week', bg: '#DBEAFE', color: '#1D4ED8', icon: RiFileTextLine },
    { label: 'Interviews Scheduled', value: '3', meta: '2 upcoming', bg: '#D1FAE5', color: '#065F46', icon: RiBriefcaseLine },
    { label: 'Offers Received', value: '1', meta: 'Congratulations!', bg: '#FEF3C7', color: '#92400E', icon: RiBookOpenLine },
];

export default function StudentDashboard() {
    const { user } = useAuth();

    return (
        <DashboardLayout>
            <div className="dash-welcome-card">
                <span className="dash-role-badge">Student Portal</span>
                <h2 className="dash-welcome-title">Welcome back, {user?.name}! 👋</h2>
                <p className="dash-welcome-subtitle">
                    Track your job applications, upcoming interviews, and placement resources all in one place.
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
                    Recent Applications
                </h3>
                {['Software Engineer @ Google', 'Frontend Dev @ Stripe', 'React Dev @ Notion'].map((job) => (
                    <div key={job} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: 'var(--space-4) 0', borderBottom: '1px solid var(--color-border)'
                    }}>
                        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>{job}</span>
                        <span className="badge badge-primary">Applied</span>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
}
