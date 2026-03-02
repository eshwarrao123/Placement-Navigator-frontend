import React, { useState, useMemo } from 'react';
import {
    ResponsiveContainer, LineChart, Line, AreaChart, Area,
    BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import {
    RiBarChartGroupedLine, RiGroupLine, RiUserLine, RiBriefcaseLine,
    RiBuilding2Line, RiFilePaperLine, RiPercentLine, RiArrowUpLine,
    RiArrowDownLine, RiFilter3Line, RiRefreshLine, RiDownloadLine,
    RiCheckboxCircleLine, RiTimeLine, RiMapPinUserLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './GlobalAnalytics.css';

/* ═══════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════ */
const KPIS = {
    totalUsers: 1909,
    activeUsers: 843,
    totalStudents: 1420,
    totalRecruiters: 215,
    totalDrives: 84,
    totalApps: 4520,
    placementRate: 78.4,
    internConv: 64.2,
};

const CHART_COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4'];

const DATA_ROLES = [
    { name: 'Students', value: 1420 },
    { name: 'Recruiters', value: 215 },
    { name: 'Coordinators', value: 24 },
    { name: 'Admins', value: 5 },
];

const DATA_REGISTRATIONS = [
    { month: 'Jan', students: 120, recruiters: 15 },
    { month: 'Feb', students: 180, recruiters: 22 },
    { month: 'Mar', students: 250, recruiters: 30 },
    { month: 'Apr', students: 210, recruiters: 25 },
    { month: 'May', students: 150, recruiters: 40 },
    { month: 'Jun', students: 310, recruiters: 55 },
    { month: 'Jul', students: 420, recruiters: 65 },
];

const DATA_FUNNEL = [
    { stage: 'Applied', count: 4520 },
    { stage: 'Shortlisted', count: 2150 },
    { stage: 'Interviewed', count: 1420 },
    { stage: 'Offered', count: 850 },
    { stage: 'Accepted', count: 780 },
];

const DATA_INTERNSHIPS = [
    { month: 'Jan', ongoing: 120, conversions: 20 },
    { month: 'Feb', ongoing: 145, conversions: 35 },
    { month: 'Mar', ongoing: 190, conversions: 50 },
    { month: 'Apr', ongoing: 210, conversions: 80 },
    { month: 'May', ongoing: 260, conversions: 120 },
    { month: 'Jun', ongoing: 320, conversions: 165 },
];

const ACTIVITY_FEED = [
    { id: 1, type: 'placement', user: 'TechFlow Inc.', action: 'completed drive with 24 offers', time: '10 mins ago', icon: RiBuilding2Line, color: '#10B981' },
    { id: 2, type: 'user', user: 'Sarah Jenks', action: 'registered as a new Coordinator', time: '1 hour ago', icon: RiUserLine, color: '#3B82F6' },
    { id: 3, type: 'system', user: 'System', action: 'generated weekly placement report', time: '3 hours ago', icon: RiFilePaperLine, color: '#8B5CF6' },
    { id: 4, type: 'ppo', user: 'DataSys', action: 'converted 12 interns to full-time (PPO)', time: '5 hours ago', icon: RiPercentLine, color: '#F59E0B' },
    { id: 5, type: 'drive', user: 'CloudNet', action: 'posted a new On-Campus Placement Drive', time: 'Yesterday', icon: RiBriefcaseLine, color: '#06B6D4' },
];

/* ── Custom Pie Label ── */
const renderPieLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RAD = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RAD);
    const y = cy + radius * Math.sin(-midAngle * RAD);
    if (percent < 0.05) return null;
    return (
        <text x={x} y={y} fill="white" fontSize={11} fontWeight="bold" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

/* ── Custom Tooltip ── */
const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) return null;
    return (
        <div className="ga-tooltip">
            <p className="ga-tooltip-lbl">{label}</p>
            {payload.map((p, i) => (
                <p key={i} className="ga-tooltip-val" style={{ color: p.color }}>
                    {p.name}: <strong>{p.value.toLocaleString()}</strong>
                </p>
            ))}
        </div>
    );
};

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function GlobalAnalytics() {
    const [filters, setFilters] = useState({
        year: '2025-2026',
        branch: 'All Branches',
        company: 'All Companies',
        timeRange: 'Last 6 Months',
    });
    const [isUpdating, setIsUpdating] = useState(false);

    const handleFilterChange = (key, val) => {
        setFilters(p => ({ ...p, [key]: val }));
        setIsUpdating(true);
        setTimeout(() => setIsUpdating(false), 600); // Simulate mock network delay
    };

    /* KPI Cards Config */
    const KPI_CARDS = [
        { title: 'Total Users', val: KPIS.totalUsers.toLocaleString(), icon: RiGroupLine, color: '#3B82F6', trend: '+12%', up: true },
        { title: 'Active Users', val: KPIS.activeUsers.toLocaleString(), icon: RiMapPinUserLine, color: '#8B5CF6', trend: '+5%', up: true },
        { title: 'Total Students', val: KPIS.totalStudents.toLocaleString(), icon: RiUserLine, color: '#10B981', trend: '+18%', up: true },
        { title: 'Total Recruiters', val: KPIS.totalRecruiters.toLocaleString(), icon: RiBuilding2Line, color: '#F59E0B', trend: '+2%', up: true },
        { title: 'Placement Drives', val: KPIS.totalDrives.toLocaleString(), icon: RiBriefcaseLine, color: '#06B6D4', trend: '+8%', up: true },
        { title: 'Applications', val: KPIS.totalApps.toLocaleString(), icon: RiFilePaperLine, color: '#6366F1', trend: '+24%', up: true },
        { title: 'Placement Rate', val: `${KPIS.placementRate}%`, icon: RiPercentLine, color: '#EC4899', trend: '+3.2%', up: true },
        { title: 'Intern Conversion', val: `${KPIS.internConv}%`, icon: RiTimeLine, color: '#14B8A6', trend: '-1.4%', up: false },
    ];

    return (
        <DashboardLayout>
            <div className="ga-page">

                {/* ── Header & Filters ── */}
                <div className="ga-topbar">
                    <div className="ga-hdr">
                        <div className="ga-hdr-icon"><RiBarChartGroupedLine /></div>
                        <div>
                            <h1 className="ga-page-title">Global Analytics</h1>
                            <p className="ga-page-sub">Executive overview of platform activity and placement metrics</p>
                        </div>
                    </div>

                    <div className="ga-filters">
                        <div className="ga-filter-group">
                            <RiFilter3Line className="ga-filter-icon" />
                            <select value={filters.year} onChange={e => handleFilterChange('year', e.target.value)}>
                                <option>2025-2026</option><option>2024-2025</option><option>2023-2024</option>
                            </select>
                            <select value={filters.branch} onChange={e => handleFilterChange('branch', e.target.value)}>
                                <option>All Branches</option><option>Computer Science</option><option>Electronics</option><option>Mechanical</option>
                            </select>
                            <select value={filters.timeRange} onChange={e => handleFilterChange('timeRange', e.target.value)}>
                                <option>Last 6 Months</option><option>Last 30 Days</option><option>Year to Date</option>
                            </select>
                        </div>
                        <button className="ga-btn ga-btn--ghost" onClick={() => handleFilterChange('year', filters.year)}>
                            <RiRefreshLine className={isUpdating ? 'ga-spin' : ''} /> Refresh
                        </button>
                        <button className="ga-btn ga-btn--primary">
                            <RiDownloadLine /> Export PDF
                        </button>
                    </div>
                </div>

                <div className={`ga-content ${isUpdating ? 'ga-content--updating' : ''}`}>

                    {/* ── KPI Grid ── */}
                    <div className="ga-kpi-grid">
                        {KPI_CARDS.map(k => (
                            <div key={k.title} className="ga-kpi-card" style={{ '--kpi-color': k.color }}>
                                <div className="ga-kpi-top">
                                    <h3 className="ga-kpi-title">{k.title}</h3>
                                    <div className="ga-kpi-icon"><k.icon /></div>
                                </div>
                                <div className="ga-kpi-bottom">
                                    <p className="ga-kpi-val">{k.val}</p>
                                    <div className={`ga-kpi-trend ${k.up ? 'ga-trend--up' : 'ga-trend--down'}`}>
                                        {k.up ? <RiArrowUpLine /> : <RiArrowDownLine />} {k.trend}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── Main Charts Grid ── */}
                    <div className="ga-charts-grid">

                        {/* Users by Role (Pie) */}
                        <div className="ga-chart-card">
                            <h3 className="ga-chart-title">User Distribution</h3>
                            <ResponsiveContainer width="100%" height={260}>
                                <PieChart>
                                    <Pie data={DATA_ROLES} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value" labelLine={false} label={renderPieLabel}>
                                        {DATA_ROLES.map((entry, index) => <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#4B5563' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Monthly Registrations (Line) */}
                        <div className="ga-chart-card ga-chart--wide">
                            <h3 className="ga-chart-title">Growth & Registrations</h3>
                            <ResponsiveContainer width="100%" height={260}>
                                <LineChart data={DATA_REGISTRATIONS} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#4B5563' }} />
                                    <Line type="monotone" name="Students" dataKey="students" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                    <Line type="monotone" name="Recruiters" dataKey="recruiters" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Placement Funnel (Bar) */}
                        <div className="ga-chart-card ga-chart--wide">
                            <h3 className="ga-chart-title">Placement Funnel</h3>
                            <ResponsiveContainer width="100%" height={260}>
                                <BarChart data={DATA_FUNNEL} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                                    <XAxis type="number" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                                    <YAxis dataKey="stage" type="category" tick={{ fontSize: 12, fill: '#4B5563', fontWeight: 500 }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F3F4F6' }} />
                                    <Bar dataKey="count" name="Candidates" fill="#8B5CF6" radius={[0, 4, 4, 0]} barSize={28}>
                                        {DATA_FUNNEL.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fillOpacity={1 - (index * 0.15)} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Internship to PPO (Area) */}
                        <div className="ga-chart-card">
                            <h3 className="ga-chart-title">PPO Conversions</h3>
                            <ResponsiveContainer width="100%" height={260}>
                                <AreaChart data={DATA_INTERNSHIPS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorOngoing" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#4B5563' }} />
                                    <Area type="monotone" name="Ongoing Internships" dataKey="ongoing" stroke="#06B6D4" strokeWidth={2} fillOpacity={1} fill="url(#colorOngoing)" />
                                    <Area type="monotone" name="PPO Conversions" dataKey="conversions" stroke="#F59E0B" strokeWidth={2} fillOpacity={1} fill="url(#colorConv)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                    </div>

                    {/* ── Recent Activity ── */}
                    <div className="ga-activity-section">
                        <h3 className="ga-chart-title">Recent Platform Activity</h3>
                        <div className="ga-activity-list">
                            {ACTIVITY_FEED.map(act => (
                                <div key={act.id} className="ga-activity-item">
                                    <div className="ga-activity-icon" style={{ background: `${act.color}15`, color: act.color }}>
                                        <act.icon />
                                    </div>
                                    <div className="ga-activity-content">
                                        <p className="ga-activity-text">
                                            <strong>{act.user}</strong> {act.action}
                                        </p>
                                        <p className="ga-activity-time">{act.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}
