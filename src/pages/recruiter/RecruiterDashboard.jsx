import React, { useMemo } from 'react';
import {
    ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    AreaChart, Area,
    PieChart, Pie, Cell,
    FunnelChart, Funnel, LabelList,
} from 'recharts';
import {
    RiBriefcaseLine, RiGroupLine, RiStarLine, RiCalendarLine,
    RiCheckboxCircleLine, RiCloseCircleLine, RiArrowUpLine, RiArrowDownLine,
    RiTimeLine, RiUserLine, RiBarChartLine, RiPieChartLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { useShortlisted } from '../../context/ShortlistedContext';
import './RecruiterDashboard.css';

/* ─── Mock posted jobs data (mirrors PostJob page) ─── */
const MOCK_JOBS = [
    { id: 1, title: 'React Developer', applicants: 43, deadline: '2026-03-20' },
    { id: 2, title: 'Backend Engineer', applicants: 31, deadline: '2026-03-25' },
    { id: 3, title: 'ML Intern', applicants: 22, deadline: '2026-04-01' },
    { id: 4, title: 'DevOps Engineer', applicants: 19, deadline: '2026-03-30' },
    { id: 5, title: 'Full-Stack Developer', applicants: 27, deadline: '2026-04-05' },
    { id: 6, title: 'Data Analyst', applicants: 15, deadline: '2026-04-10' },
];

/* ─── Hiring funnel stages ─── */
const FUNNEL_STAGES = [
    { stage: 'Applied', count: 157 },
    { stage: 'Reviewed', count: 98 },
    { stage: 'Shortlisted', count: 34 },
    { stage: 'Interview Scheduled', count: 18 },
    { stage: 'Selected', count: 6 },
];

/* ─── Colors ─── */
const PIE_COLORS = ['#2563EB', '#7C3AED', '#0891B2', '#D97706', '#16A34A', '#DC2626', '#DB2777'];
const CHART_BLUE = '#2563EB';
const CHART_GREEN = '#16A34A';

/* ─── Custom tooltip ─── */
function ChartTooltip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="rd-tooltip">
            {label && <p className="rd-tooltip-label">{label}</p>}
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color }} className="rd-tooltip-row">
                    {p.name}: <strong>{p.value}</strong>
                </p>
            ))}
        </div>
    );
}

/* ─── Metric card ─── */
function MetricCard({ label, value, meta, icon: Icon, trend, colorCls }) {
    return (
        <div className={`rd-metric ${colorCls}`}>
            <div className="rd-metric-top">
                <div className="rd-metric-icon"><Icon /></div>
                <span className={`rd-metric-trend rd-metric-trend--${trend > 0 ? 'up' : 'neutral'}`}>
                    {trend > 0 ? <RiArrowUpLine /> : trend < 0 ? <RiArrowDownLine /> : null}
                    {meta}
                </span>
            </div>
            <p className="rd-metric-val">{value}</p>
            <p className="rd-metric-lbl">{label}</p>
        </div>
    );
}

/* ─── Section header ─── */
function SectionTitle({ icon: Icon, title, sub }) {
    return (
        <div className="rd-section-hdr">
            <div className="rd-section-icon"><Icon /></div>
            <div>
                <h2 className="rd-section-title">{title}</h2>
                {sub && <p className="rd-section-sub">{sub}</p>}
            </div>
        </div>
    );
}

function initials(n) { return n.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2); }
function statusCls(s) {
    switch (s) {
        case 'Shortlisted': return 'rd-badge--shortlisted';
        case 'Interview Scheduled': return 'rd-badge--interview';
        case 'Selected': return 'rd-badge--selected';
        case 'Rejected': return 'rd-badge--rejected';
        default: return '';
    }
}

/* ══════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════ */
export default function RecruiterDashboard() {
    const { user } = useAuth();
    const { shortlisted } = useShortlisted();

    /* ── Derived metrics ── */
    const totalJobs = MOCK_JOBS.length;
    const totalApplicants = MOCK_JOBS.reduce((a, j) => a + j.applicants, 0);
    const shortlistedCount = shortlisted.length;
    const interviewCount = shortlisted.filter(c => c.interview).length;
    const selectedCount = shortlisted.filter(c => c.status === 'Selected').length;
    const rejectedCount = shortlisted.filter(c => c.status === 'Rejected').length;

    /* ── Branch distribution for pie chart ── */
    const branchData = useMemo(() => {
        const map = {};
        shortlisted.forEach(c => { map[c.branch] = (map[c.branch] || 0) + 1; });
        return Object.entries(map).map(([name, value]) => ({ name, value }));
    }, [shortlisted]);

    /* ── Recent activity ── */
    const recentShortlisted = shortlisted.slice(0, 4);
    const recentInterviewed = shortlisted.filter(c => c.interview).slice(0, 3);
    const recentSelected = shortlisted.filter(c => c.status === 'Selected');

    return (
        <DashboardLayout>
            <div className="rd-page">

                {/* ── Welcome banner ── */}
                <div className="rd-banner">
                    <div className="rd-banner-text">
                        <span className="rd-banner-badge">Recruiter Portal</span>
                        <h1 className="rd-banner-title">Welcome back, {user?.name || 'Recruiter'}! 🏢</h1>
                        <p className="rd-banner-sub">Here's your hiring overview for today.</p>
                    </div>
                    <div className="rd-banner-art" aria-hidden="true">📊</div>
                </div>

                {/* ── Metric cards ── */}
                <div className="rd-metrics">
                    <MetricCard label="Jobs Posted" value={totalJobs} meta="+2 this month" trend={1} icon={RiBriefcaseLine} colorCls="rd-metric--blue" />
                    <MetricCard label="Total Applicants" value={totalApplicants} meta="+22 this week" trend={1} icon={RiGroupLine} colorCls="rd-metric--indigo" />
                    <MetricCard label="Shortlisted" value={shortlistedCount} meta="Active pool" trend={0} icon={RiStarLine} colorCls="rd-metric--amber" />
                    <MetricCard label="Interviews" value={interviewCount} meta="Scheduled" trend={0} icon={RiCalendarLine} colorCls="rd-metric--cyan" />
                    <MetricCard label="Selected" value={selectedCount} meta="Final offers" trend={1} icon={RiCheckboxCircleLine} colorCls="rd-metric--green" />
                    <MetricCard label="Rejected" value={rejectedCount} meta="This cycle" trend={-1} icon={RiCloseCircleLine} colorCls="rd-metric--red" />
                </div>

                {/* ── Charts row ── */}
                <div className="rd-charts-row">

                    {/* Bar Chart: Applications per job */}
                    <div className="rd-chart-card rd-chart-card--wide">
                        <SectionTitle icon={RiBarChartLine} title="Applications per Job" sub="Total applicants across all postings" />
                        <ResponsiveContainer width="100%" height={240}>
                            <BarChart data={MOCK_JOBS} margin={{ top: 8, right: 16, left: -10, bottom: 40 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis
                                    dataKey="title" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }}
                                    angle={-25} textAnchor="end" interval={0}
                                />
                                <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                                <Tooltip content={<ChartTooltip />} />
                                <Bar dataKey="applicants" name="Applicants" fill={CHART_BLUE} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Pie Chart: Branch distribution */}
                    <div className="rd-chart-card">
                        <SectionTitle icon={RiPieChartLine} title="Branch Distribution" sub="Shortlisted by department" />
                        {branchData.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={200}>
                                    <PieChart>
                                        <Pie
                                            data={branchData} cx="50%" cy="50%"
                                            innerRadius={55} outerRadius={85}
                                            paddingAngle={3} dataKey="value"
                                        >
                                            {branchData.map((_, i) => (
                                                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<ChartTooltip />} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="rd-pie-legend">
                                    {branchData.map((d, i) => (
                                        <span key={d.name} className="rd-pie-legend-item">
                                            <span className="rd-pie-dot" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                                            {d.name} <strong>({d.value})</strong>
                                        </span>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="rd-chart-empty">No shortlisted candidates yet</div>
                        )}
                    </div>
                </div>

                {/* Area Chart: Hiring funnel */}
                <div className="rd-chart-card rd-chart-card--full">
                    <SectionTitle icon={RiBarChartLine} title="Hiring Funnel" sub="Candidate progression through hiring stages" />
                    <ResponsiveContainer width="100%" height={220}>
                        <AreaChart data={FUNNEL_STAGES} margin={{ top: 8, right: 16, left: -10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="funnelGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={CHART_GREEN} stopOpacity={0.25} />
                                    <stop offset="95%" stopColor={CHART_GREEN} stopOpacity={0.02} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                            <XAxis dataKey="stage" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                            <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                            <Tooltip content={<ChartTooltip />} />
                            <Area
                                type="monotone" dataKey="count" name="Candidates"
                                stroke={CHART_GREEN} strokeWidth={2.5}
                                fill="url(#funnelGrad)"
                                dot={{ r: 5, fill: CHART_GREEN, strokeWidth: 2, stroke: '#fff' }}
                                activeDot={{ r: 7 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* ── Recent Activity ── */}
                <div className="rd-activity-grid">

                    {/* Recently Shortlisted */}
                    <div className="rd-activity-card">
                        <SectionTitle icon={RiStarLine} title="Recently Shortlisted" />
                        {recentShortlisted.length === 0 && <p className="rd-empty">No candidates shortlisted yet.</p>}
                        <ul className="rd-activity-list">
                            {recentShortlisted.map(c => (
                                <li key={c.id} className="rd-activity-row">
                                    <div className="rd-act-avatar">{initials(c.name)}</div>
                                    <div className="rd-act-info">
                                        <p className="rd-act-name">{c.name}</p>
                                        <p className="rd-act-meta">{c.branch} · CGPA {c.cgpa}</p>
                                    </div>
                                    <span className={`rd-badge ${statusCls(c.status)}`}>{c.status}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Recently Interviewed */}
                    <div className="rd-activity-card">
                        <SectionTitle icon={RiCalendarLine} title="Recent Interviews" />
                        {recentInterviewed.length === 0 && <p className="rd-empty">No interviews scheduled yet.</p>}
                        <ul className="rd-activity-list">
                            {recentInterviewed.map(c => (
                                <li key={c.id} className="rd-activity-row">
                                    <div className="rd-act-avatar">{initials(c.name)}</div>
                                    <div className="rd-act-info">
                                        <p className="rd-act-name">{c.name}</p>
                                        <p className="rd-act-meta">
                                            <RiTimeLine style={{ verticalAlign: 'middle' }} />
                                            {' '}{c.interview?.date} · {c.interview?.time}
                                        </p>
                                    </div>
                                    <span className={`rd-mode-tag rd-mode-tag--${(c.interview?.mode || '').toLowerCase()}`}>
                                        {c.interview?.mode}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Selected Candidates */}
                    <div className="rd-activity-card">
                        <SectionTitle icon={RiCheckboxCircleLine} title="Selected Candidates" />
                        {recentSelected.length === 0 && <p className="rd-empty">No candidates selected yet.</p>}
                        <ul className="rd-activity-list">
                            {recentSelected.map(c => (
                                <li key={c.id} className="rd-activity-row">
                                    <div className="rd-act-avatar rd-act-avatar--green">{initials(c.name)}</div>
                                    <div className="rd-act-info">
                                        <p className="rd-act-name">{c.name}</p>
                                        <p className="rd-act-meta">{c.branch} · {c.gradYear}</p>
                                    </div>
                                    <span className="rd-match-chip">{c.matchPct ?? 0}% match</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
