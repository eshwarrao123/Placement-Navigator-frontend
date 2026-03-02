import React, { useState, useMemo } from 'react';
import {
    ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell,
    LineChart, Line,
    PieChart, Pie,
    AreaChart, Area,
} from 'recharts';
import {
    RiDownloadLine, RiFilePdfLine, RiFileExcelLine, RiFilterLine,
    RiCloseLine, RiGroupLine, RiTrophyLine, RiPercentLine,
    RiBriefcaseLine, RiBuildingLine, RiMoneyDollarCircleLine,
    RiRefreshLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './PlacementReports.css';

/* ═══════════════════════════════════════════
   MOCK DATA SETS (keyed by academic year)
═══════════════════════════════════════════ */
const DATA = {
    '2025–26': {
        kpi: {
            totalStudents: 320, placed: 198, avgPackage: '8.4 LPA',
            highestPackage: '28 LPA', companies: 24,
        },
        branchPlacement: [
            { branch: 'CS', placed: 62, total: 80 },
            { branch: 'IT', placed: 51, total: 68 },
            { branch: 'DS', placed: 38, total: 48 },
            { branch: 'EXTC', placed: 22, total: 55 },
            { branch: 'MECH', placed: 14, total: 42 },
            { branch: 'MBA', placed: 11, total: 27 },
        ],
        trend: [
            { month: 'Oct', offers: 12 },
            { month: 'Nov', offers: 24 },
            { month: 'Dec', offers: 31 },
            { month: 'Jan', offers: 45 },
            { month: 'Feb', offers: 58 },
            { month: 'Mar', offers: 28 },
        ],
        companyDist: [
            { name: 'Google', value: 22 },
            { name: 'Microsoft', value: 18 },
            { name: 'Amazon', value: 35 },
            { name: 'FinCore Analytics', value: 28 },
            { name: 'CyberShield Labs', value: 19 },
            { name: 'RetailSpark', value: 14 },
            { name: 'Others', value: 62 },
        ],
        driveParticipation: [
            { drive: 'SWE Internship', registered: 84, appeared: 78 },
            { drive: 'Full-Stack Dev', registered: 62, appeared: 58 },
            { drive: 'Data Science', registered: 45, appeared: 42 },
            { drive: 'Cloud Hiring', registered: 38, appeared: 35 },
            { drive: 'Cybersecurity', registered: 29, appeared: 27 },
        ],
    },
    '2024–25': {
        kpi: {
            totalStudents: 295, placed: 171, avgPackage: '7.2 LPA',
            highestPackage: '22 LPA', companies: 19,
        },
        branchPlacement: [
            { branch: 'CS', placed: 52, total: 74 },
            { branch: 'IT', placed: 43, total: 62 },
            { branch: 'DS', placed: 28, total: 42 },
            { branch: 'EXTC', placed: 18, total: 51 },
            { branch: 'MECH', placed: 11, total: 40 },
            { branch: 'MBA', placed: 9, total: 26 },
        ],
        trend: [
            { month: 'Oct', offers: 8 },
            { month: 'Nov', offers: 18 },
            { month: 'Dec', offers: 27 },
            { month: 'Jan', offers: 38 },
            { month: 'Feb', offers: 48 },
            { month: 'Mar', offers: 32 },
        ],
        companyDist: [
            { name: 'Google', value: 18 },
            { name: 'Microsoft', value: 15 },
            { name: 'Amazon', value: 28 },
            { name: 'FinCore Analytics', value: 22 },
            { name: 'CyberShield Labs', value: 14 },
            { name: 'Others', value: 74 },
        ],
        driveParticipation: [
            { drive: 'SWE Internship', registered: 72, appeared: 65 },
            { drive: 'Full-Stack Dev', registered: 55, appeared: 50 },
            { drive: 'Data Science', registered: 38, appeared: 34 },
            { drive: 'Cloud Hiring', registered: 31, appeared: 28 },
        ],
    },
    '2023–24': {
        kpi: {
            totalStudents: 270, placed: 143, avgPackage: '6.5 LPA',
            highestPackage: '18 LPA', companies: 14,
        },
        branchPlacement: [
            { branch: 'CS', placed: 44, total: 68 },
            { branch: 'IT', placed: 36, total: 58 },
            { branch: 'DS', placed: 20, total: 36 },
            { branch: 'EXTC', placed: 14, total: 48 },
            { branch: 'MECH', placed: 9, total: 38 },
            { branch: 'MBA', placed: 7, total: 22 },
        ],
        trend: [
            { month: 'Oct', offers: 5 },
            { month: 'Nov', offers: 14 },
            { month: 'Dec', offers: 22 },
            { month: 'Jan', offers: 34 },
            { month: 'Feb', offers: 42 },
            { month: 'Mar', offers: 26 },
        ],
        companyDist: [
            { name: 'Google', value: 14 },
            { name: 'Microsoft', value: 12 },
            { name: 'Amazon', value: 22 },
            { name: 'Others', value: 95 },
        ],
        driveParticipation: [
            { drive: 'SWE Internship', registered: 64, appeared: 58 },
            { drive: 'Full-Stack Dev', registered: 48, appeared: 42 },
            { drive: 'Data Science', registered: 32, appeared: 28 },
        ],
    },
};

const YEARS = Object.keys(DATA);
const BRANCHES = ['All Branches', 'CS', 'IT', 'DS', 'EXTC', 'MECH', 'MBA'];
const COMPANIES = ['All Companies', 'Google', 'Microsoft', 'Amazon', 'FinCore Analytics', 'CyberShield Labs', 'RetailSpark'];
const DRIVES = ['All Drives', 'SWE Internship', 'Full-Stack Dev', 'Data Science', 'Cloud Hiring', 'Cybersecurity'];

const PIE_COLORS = ['#2563EB', '#7C3AED', '#0891B2', '#16A34A', '#D97706', '#DB2777', '#94A3B8'];
const BAR_PLACED = '#2563EB';
const BAR_TOTAL = '#BFDBFE';
const LINE_COLOR = '#16A34A';
const AREA_REG = '#6366F1';
const AREA_APP = '#A5B4FC';

/* ─── Custom tooltip ─── */
function ChartTip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="pr-tooltip">
            {label && <p className="pr-tooltip-label">{label}</p>}
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
            ))}
        </div>
    );
}

/* ─── KPI Card ─── */
function KpiCard({ icon: Icon, label, value, sub, colorCls }) {
    return (
        <div className={`pr-kpi ${colorCls}`}>
            <div className="pr-kpi-icon"><Icon /></div>
            <div className="pr-kpi-body">
                <p className="pr-kpi-val">{value}</p>
                <p className="pr-kpi-lbl">{label}</p>
                {sub && <p className="pr-kpi-sub">{sub}</p>}
            </div>
        </div>
    );
}

/* ─── Section header ─── */
function ChartHeader({ title, sub }) {
    return (
        <div className="pr-chart-hdr">
            <p className="pr-chart-title">{title}</p>
            {sub && <p className="pr-chart-sub">{sub}</p>}
        </div>
    );
}

/* ─── Mock export handlers ─── */
function mockExport(type) {
    const el = document.createElement('div');
    el.textContent = `✅ ${type} export initiated — file would download in a production build.`;
    el.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#1E3A5F;color:white;padding:12px 20px;border-radius:10px;font-size:13px;box-shadow:0 4px 24px rgba(0,0,0,.3);z-index:9999;transition:opacity .3s';
    document.body.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2500);
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function PlacementReports() {
    const [year, setYear] = useState(YEARS[0]);
    const [branch, setBranch] = useState('All Branches');
    const [company, setCompany] = useState('All Companies');
    const [drive, setDrive] = useState('All Drives');
    const [filterOpen, setFilterOpen] = useState(false);

    const d = DATA[year];

    /* Apply branch filter to branchPlacement */
    const branchData = useMemo(() => {
        return branch === 'All Branches'
            ? d.branchPlacement
            : d.branchPlacement.filter(b => b.branch === branch);
    }, [year, branch]);

    /* Apply company filter to pie */
    const pieData = useMemo(() => {
        return company === 'All Companies'
            ? d.companyDist
            : d.companyDist.filter(c => c.name === company || c.name === 'Others');
    }, [year, company]);

    /* Apply drive filter */
    const driveData = useMemo(() => {
        return drive === 'All Drives'
            ? d.driveParticipation
            : d.driveParticipation.filter(dv => dv.drive === drive);
    }, [year, drive]);

    const placementPct = Math.round((d.kpi.placed / d.kpi.totalStudents) * 100);

    const activeFilters = [
        branch !== 'All Branches',
        company !== 'All Companies',
        drive !== 'All Drives',
    ].filter(Boolean).length;

    const resetSub = () => { setBranch('All Branches'); setCompany('All Companies'); setDrive('All Drives'); };

    return (
        <DashboardLayout>
            <div className="pr-page">

                {/* ── Header ── */}
                <div className="pr-page-hdr">
                    <div>
                        <h1 className="pr-page-title">Placement Reports</h1>
                        <p className="pr-page-sub">Analytics and insights across placement drives</p>
                    </div>
                    <div className="pr-hdr-actions">
                        <button className="pr-export-btn pr-export-btn--pdf" onClick={() => mockExport('PDF')}>
                            <RiFilePdfLine /> Export PDF
                        </button>
                        <button className="pr-export-btn pr-export-btn--csv" onClick={() => mockExport('CSV')}>
                            <RiFileExcelLine /> Export CSV
                        </button>
                    </div>
                </div>

                {/* ── Filter toolbar ── */}
                <div className="pr-filter-bar">
                    {/* Year selector — always visible */}
                    <div className="pr-year-tabs">
                        {YEARS.map(y => (
                            <button
                                key={y}
                                className={`pr-year-tab ${year === y ? 'pr-year-tab--active' : ''}`}
                                onClick={() => setYear(y)}
                            >{y}</button>
                        ))}
                    </div>

                    <div className="pr-filter-right">
                        <button
                            className={`pr-filter-toggle ${activeFilters ? 'pr-filter-toggle--active' : ''}`}
                            onClick={() => setFilterOpen(v => !v)}
                        >
                            <RiFilterLine /> Filters
                            {activeFilters > 0 && <span className="pr-filter-count">{activeFilters}</span>}
                        </button>
                        {activeFilters > 0 && (
                            <button className="pr-reset-btn" onClick={resetSub}><RiRefreshLine /> Reset</button>
                        )}
                    </div>
                </div>

                {/* Filter sub-panel */}
                {filterOpen && (
                    <div className="pr-filter-panel">
                        <div className="pr-filter-group">
                            <label className="pr-filter-lbl">Branch</label>
                            <select className="pr-fsel" value={branch} onChange={e => setBranch(e.target.value)}>
                                {BRANCHES.map(b => <option key={b}>{b}</option>)}
                            </select>
                        </div>
                        <div className="pr-filter-group">
                            <label className="pr-filter-lbl">Company</label>
                            <select className="pr-fsel" value={company} onChange={e => setCompany(e.target.value)}>
                                {COMPANIES.map(c => <option key={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="pr-filter-group">
                            <label className="pr-filter-lbl">Drive</label>
                            <select className="pr-fsel" value={drive} onChange={e => setDrive(e.target.value)}>
                                {DRIVES.map(d => <option key={d}>{d}</option>)}
                            </select>
                        </div>
                    </div>
                )}

                {/* ── KPI Cards ── */}
                <div className="pr-kpi-grid">
                    <KpiCard icon={RiGroupLine} label="Students Registered" value={d.kpi.totalStudents} colorCls="pr-kpi--blue" />
                    <KpiCard icon={RiTrophyLine} label="Students Placed" value={d.kpi.placed} colorCls="pr-kpi--green" />
                    <KpiCard icon={RiPercentLine} label="Placement Percentage" value={`${placementPct}%`} colorCls="pr-kpi--indigo" sub={`${d.kpi.placed} of ${d.kpi.totalStudents}`} />
                    <KpiCard icon={RiMoneyDollarCircleLine} label="Average Package" value={d.kpi.avgPackage} colorCls="pr-kpi--amber" />
                    <KpiCard icon={RiTrophyLine} label="Highest Package" value={d.kpi.highestPackage} colorCls="pr-kpi--rose" />
                    <KpiCard icon={RiBuildingLine} label="Companies Participated" value={d.kpi.companies} colorCls="pr-kpi--teal" />
                </div>

                {/* ── Charts row 1: Branch + Pie ── */}
                <div className="pr-charts-row pr-charts-row--2-1">

                    {/* Bar: Placement by Branch */}
                    <div className="pr-chart-card">
                        <ChartHeader title="Placement by Branch" sub="Placed vs total eligible students per department" />
                        <ResponsiveContainer width="100%" height={240}>
                            <BarChart data={branchData} margin={{ top: 8, right: 16, left: -16, bottom: 0 }} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis dataKey="branch" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                                <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                                <Tooltip content={<ChartTip />} />
                                <Legend wrapperStyle={{ fontSize: 11 }} />
                                <Bar dataKey="total" name="Total" fill={BAR_TOTAL} radius={[4, 4, 0, 0]} />
                                <Bar dataKey="placed" name="Placed" fill={BAR_PLACED} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Pie: Company-wise Distribution */}
                    <div className="pr-chart-card">
                        <ChartHeader title="Company-wise Distribution" sub="Offers per recruiter" />
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie
                                    data={pieData} cx="50%" cy="50%"
                                    innerRadius={52} outerRadius={82}
                                    paddingAngle={3} dataKey="value"
                                >
                                    {pieData.map((_, i) => (
                                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<ChartTip />} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="pr-pie-legend">
                            {pieData.map((item, i) => (
                                <span key={item.name} className="pr-pie-item">
                                    <span className="pr-pie-dot" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                                    {item.name} <strong>({item.value})</strong>
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Charts row 2: Trend + Drive participation ── */}
                <div className="pr-charts-row pr-charts-row--1-1">

                    {/* Line: Placement Trend */}
                    <div className="pr-chart-card">
                        <ChartHeader title="Placement Trend" sub="Monthly offer letters issued across drives" />
                        <ResponsiveContainer width="100%" height={220}>
                            <LineChart data={d.trend} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="lineGlow" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={LINE_COLOR} stopOpacity={0.2} />
                                        <stop offset="95%" stopColor={LINE_COLOR} stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                                <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                                <Tooltip content={<ChartTip />} />
                                <Line
                                    type="monotone" dataKey="offers" name="Offers" stroke={LINE_COLOR}
                                    strokeWidth={2.5} dot={{ r: 5, fill: LINE_COLOR, strokeWidth: 2, stroke: '#fff' }}
                                    activeDot={{ r: 7 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Area: Drive Participation Rate */}
                    <div className="pr-chart-card">
                        <ChartHeader title="Drive Participation Rate" sub="Registered vs appeared per drive" />
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={driveData} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }} barGap={2}>
                                <defs>
                                    <linearGradient id="regGrad" x1="1" y1="0" x2="0" y2="0">
                                        <stop offset="5%" stopColor={AREA_REG} stopOpacity={1} />
                                        <stop offset="95%" stopColor={AREA_REG} stopOpacity={.6} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} />
                                <YAxis type="category" dataKey="drive" width={100} tick={{ fontSize: 10, fill: 'var(--color-text-muted)' }} />
                                <Tooltip content={<ChartTip />} />
                                <Legend wrapperStyle={{ fontSize: 11 }} />
                                <Bar dataKey="registered" name="Registered" fill={AREA_REG} radius={[0, 4, 4, 0]} />
                                <Bar dataKey="appeared" name="Appeared" fill={AREA_APP} radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* ── Placement rate table ── */}
                <div className="pr-chart-card pr-table-card">
                    <ChartHeader title="Branch-wise Placement Rate" sub="Detailed breakdown with rate percentage" />
                    <div className="pr-tbl-wrap">
                        <table className="pr-tbl">
                            <thead>
                                <tr>
                                    <th>Branch</th>
                                    <th>Total Students</th>
                                    <th>Placed</th>
                                    <th>Not Placed</th>
                                    <th>Placement Rate</th>
                                    <th>Rate Bar</th>
                                </tr>
                            </thead>
                            <tbody>
                                {branchData.map(b => {
                                    const pct = Math.round((b.placed / b.total) * 100);
                                    return (
                                        <tr key={b.branch}>
                                            <td className="pr-tbl-strong">{b.branch}</td>
                                            <td>{b.total}</td>
                                            <td className="pr-tbl-green">{b.placed}</td>
                                            <td className="pr-tbl-red">{b.total - b.placed}</td>
                                            <td className="pr-tbl-strong">{pct}%</td>
                                            <td>
                                                <div className="pr-rate-bar">
                                                    <div className="pr-rate-fill" style={{ width: `${pct}%`, background: pct >= 75 ? '#16A34A' : pct >= 50 ? '#D97706' : '#DC2626' }} />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
