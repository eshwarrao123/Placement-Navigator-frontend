import React, { useState, useMemo } from 'react';
import {
    RiSearchLine, RiCloseLine, RiFilterLine, RiSortAsc, RiSortDesc,
    RiArrowLeftLine, RiArrowRightLine, RiCalendarLine, RiGroupLine,
    RiCheckboxCircleLine, RiCloseCircleLine, RiBriefcaseLine, RiStarLine,
    RiDownloadLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './ApplicationsMonitor.css';

/* ═══════════════════════════════════════════
   MOCK DATA  (25 applications)
═══════════════════════════════════════════ */
const MOCK_APPS = [
    { id: 1, student: 'Arjun Sharma', branch: 'Computer Science', cgpa: 9.1, company: 'Google', jobRole: 'SWE Intern', drive: 'SWE Internship Drive', appDate: '2026-02-28', status: 'Shortlisted', interviewDate: '2026-03-10' },
    { id: 2, student: 'Sneha Iyer', branch: 'Information Technology', cgpa: 9.4, company: 'Microsoft', jobRole: 'Full-Stack Developer', drive: 'Full-Stack Developer Drive', appDate: '2026-02-27', status: 'Selected', interviewDate: '2026-03-01' },
    { id: 3, student: 'Meera Krishnan', branch: 'Data Science', cgpa: 9.2, company: 'FinCore Analytics', jobRole: 'Data Analyst', drive: 'Data Science Recruitment', appDate: '2026-02-15', status: 'Rejected', interviewDate: null },
    { id: 4, student: 'Rahul Bose', branch: 'Computer Science', cgpa: 8.5, company: 'Google', jobRole: 'SWE Intern', drive: 'SWE Internship Drive', appDate: '2026-02-28', status: 'Applied', interviewDate: null },
    { id: 5, student: 'Vikram Singh', branch: 'Computer Science', cgpa: 8.8, company: 'Amazon', jobRole: 'Cloud Infra Engineer', drive: 'Cloud Engineer Hiring', appDate: '2026-03-01', status: 'Under Review', interviewDate: null },
    { id: 6, student: 'Priya Menon', branch: 'Electronics', cgpa: 8.3, company: 'FinCore Analytics', jobRole: 'Data Analyst', drive: 'Data Science Recruitment', appDate: '2026-02-14', status: 'Selected', interviewDate: '2026-02-20' },
    { id: 7, student: 'Karan Mehta', branch: 'Information Technology', cgpa: 8.0, company: 'Microsoft', jobRole: 'Full-Stack Developer', drive: 'Full-Stack Developer Drive', appDate: '2026-02-26', status: 'Shortlisted', interviewDate: '2026-03-01' },
    { id: 8, student: 'Anjali Patel', branch: 'Computer Science', cgpa: 8.7, company: 'CyberShield Labs', jobRole: 'Security Analyst', drive: 'Cybersecurity Analyst Drive', appDate: '2026-03-01', status: 'Applied', interviewDate: null },
    { id: 9, student: 'Rohan Das', branch: 'Data Science', cgpa: 8.9, company: 'Google', jobRole: 'SWE Intern', drive: 'SWE Internship Drive', appDate: '2026-02-28', status: 'Under Review', interviewDate: null },
    { id: 10, student: 'Divya Nair', branch: 'Computer Science', cgpa: 9.0, company: 'Amazon', jobRole: 'Cloud Infra Engineer', drive: 'Cloud Engineer Hiring', appDate: '2026-03-01', status: 'Applied', interviewDate: null },
    { id: 11, student: 'Siddharth Rao', branch: 'Mechanical', cgpa: 7.8, company: 'FinCore Analytics', jobRole: 'Data Analyst', drive: 'Data Science Recruitment', appDate: '2026-02-13', status: 'Rejected', interviewDate: null },
    { id: 12, student: 'Pooja Gupta', branch: 'Information Technology', cgpa: 8.4, company: 'Google', jobRole: 'SWE Intern', drive: 'SWE Internship Drive', appDate: '2026-02-28', status: 'Shortlisted', interviewDate: '2026-03-10' },
    { id: 13, student: 'Nikhil Verma', branch: 'Computer Science', cgpa: 7.5, company: 'CyberShield Labs', jobRole: 'Security Analyst', drive: 'Cybersecurity Analyst Drive', appDate: '2026-03-01', status: 'Applied', interviewDate: null },
    { id: 14, student: 'Aisha Khan', branch: 'Data Science', cgpa: 9.3, company: 'Microsoft', jobRole: 'Full-Stack Developer', drive: 'Full-Stack Developer Drive', appDate: '2026-02-25', status: 'Selected', interviewDate: '2026-03-01' },
    { id: 15, student: 'Suresh Kumar', branch: 'Information Technology', cgpa: 8.1, company: 'Amazon', jobRole: 'Cloud Infra Engineer', drive: 'Cloud Engineer Hiring', appDate: '2026-03-01', status: 'Applied', interviewDate: null },
    { id: 16, student: 'Kavita Sharma', branch: 'Electronics', cgpa: 8.6, company: 'FinCore Analytics', jobRole: 'Data Analyst', drive: 'Data Science Recruitment', appDate: '2026-02-14', status: 'Shortlisted', interviewDate: null },
    { id: 17, student: 'Manish Tiwari', branch: 'Computer Science', cgpa: 7.9, company: 'Google', jobRole: 'SWE Intern', drive: 'SWE Internship Drive', appDate: '2026-02-27', status: 'Under Review', interviewDate: null },
    { id: 18, student: 'Riya Joshi', branch: 'Data Science', cgpa: 9.1, company: 'CyberShield Labs', jobRole: 'Security Analyst', drive: 'Cybersecurity Analyst Drive', appDate: '2026-03-01', status: 'Interview Scheduled', interviewDate: '2026-03-15' },
    { id: 19, student: 'Arun Mishra', branch: 'Computer Science', cgpa: 8.2, company: 'Microsoft', jobRole: 'Full-Stack Developer', drive: 'Full-Stack Developer Drive', appDate: '2026-02-26', status: 'Rejected', interviewDate: null },
    { id: 20, student: 'Sonali Patil', branch: 'Information Technology', cgpa: 8.8, company: 'Amazon', jobRole: 'Cloud Infra Engineer', drive: 'Cloud Engineer Hiring', appDate: '2026-02-28', status: 'Shortlisted', interviewDate: null },
    { id: 21, student: 'Harsh Pandey', branch: 'Computer Science', cgpa: 7.6, company: 'Google', jobRole: 'SWE Intern', drive: 'SWE Internship Drive', appDate: '2026-02-27', status: 'Rejected', interviewDate: null },
    { id: 22, student: 'Neha Singh', branch: 'Electrical', cgpa: 8.0, company: 'FinCore Analytics', jobRole: 'Data Analyst', drive: 'Data Science Recruitment', appDate: '2026-02-15', status: 'Selected', interviewDate: '2026-02-20' },
    { id: 23, student: 'Tanveer Ahmed', branch: 'Computer Science', cgpa: 9.2, company: 'CyberShield Labs', jobRole: 'Security Analyst', drive: 'Cybersecurity Analyst Drive', appDate: '2026-03-01', status: 'Applied', interviewDate: null },
    { id: 24, student: 'Ritika Jain', branch: 'Data Science', cgpa: 8.7, company: 'Google', jobRole: 'SWE Intern', drive: 'SWE Internship Drive', appDate: '2026-02-28', status: 'Interview Scheduled', interviewDate: '2026-03-10' },
    { id: 25, student: 'Abhishek Tomar', branch: 'Information Technology', cgpa: 7.8, company: 'Amazon', jobRole: 'Cloud Infra Engineer', drive: 'Cloud Engineer Hiring', appDate: '2026-02-28', status: 'Under Review', interviewDate: null },
];

const PAGE_SIZE = 8;

const ALL_STATUSES = ['Applied', 'Under Review', 'Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected'];
const ALL_COMPANIES = [...new Set(MOCK_APPS.map(a => a.company))].sort();
const ALL_BRANCHES = [...new Set(MOCK_APPS.map(a => a.branch))].sort();
const ALL_DRIVES = [...new Set(MOCK_APPS.map(a => a.drive))].sort();

const SORT_OPTIONS = [
    { label: 'App Date (Newest)', key: 'appDate', dir: 'desc' },
    { label: 'App Date (Oldest)', key: 'appDate', dir: 'asc' },
    { label: 'CGPA (High→Low)', key: 'cgpa', dir: 'desc' },
    { label: 'CGPA (Low→High)', key: 'cgpa', dir: 'asc' },
    { label: 'Student Name (A–Z)', key: 'student', dir: 'asc' },
    { label: 'Status', key: 'status', dir: 'asc' },
];

function fmtDate(d) {
    if (!d) return '—';
    const [y, m, day] = d.split('-').map(Number);
    return new Date(y, m - 1, day).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
function initials(name) { return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase(); }

const STATUS_CLS = {
    'Applied': 'am-badge--applied',
    'Under Review': 'am-badge--review',
    'Shortlisted': 'am-badge--shortlisted',
    'Interview Scheduled': 'am-badge--interview',
    'Selected': 'am-badge--selected',
    'Rejected': 'am-badge--rejected',
};

/* ─── Summary card ─── */
function SummaryCard({ icon: Icon, label, value, colorCls, sub }) {
    return (
        <div className={`am-summary ${colorCls}`}>
            <div className="am-summary-icon"><Icon /></div>
            <div className="am-summary-info">
                <p className="am-summary-val">{value}</p>
                <p className="am-summary-lbl">{label}</p>
                {sub && <p className="am-summary-sub">{sub}</p>}
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function ApplicationsMonitor() {
    // Filters
    const [search, setSearch] = useState('');
    const [filterCo, setFilterCo] = useState('All');
    const [filterBr, setFilterBr] = useState('All');
    const [filterDrive, setFilterDrive] = useState('All');
    const [filterStatus, setFilterSts] = useState('All');
    const [cgpaMin, setCgpaMin] = useState('');
    const [cgpaMax, setCgpaMax] = useState('');
    const [sortIdx, setSortIdx] = useState(0);
    const [page, setPage] = useState(1);
    const [filterOpen, setFilterOpen] = useState(false);

    const sort = SORT_OPTIONS[sortIdx];

    /* ── Summary metrics ── */
    const totalApps = MOCK_APPS.length;
    const totalSel = MOCK_APPS.filter(a => a.status === 'Selected').length;
    const totalRej = MOCK_APPS.filter(a => a.status === 'Rejected').length;
    const activeDrives = [...new Set(MOCK_APPS.filter(a => !['Selected', 'Rejected'].includes(a.status)).map(a => a.drive))].length;
    const avgCGPA = (MOCK_APPS.filter(a => a.status === 'Selected').reduce((s, a) => s + a.cgpa, 0) / totalSel || 0).toFixed(2);

    /* ── Filtered & sorted list ── */
    const filtered = useMemo(() => {
        let list = MOCK_APPS;
        if (search) list = list.filter(a => a.student.toLowerCase().includes(search.toLowerCase()));
        if (filterCo !== 'All') list = list.filter(a => a.company === filterCo);
        if (filterBr !== 'All') list = list.filter(a => a.branch === filterBr);
        if (filterDrive !== 'All') list = list.filter(a => a.drive === filterDrive);
        if (filterStatus !== 'All') list = list.filter(a => a.status === filterStatus);
        if (cgpaMin !== '') list = list.filter(a => a.cgpa >= +cgpaMin);
        if (cgpaMax !== '') list = list.filter(a => a.cgpa <= +cgpaMax);
        list = [...list].sort((a, b) => {
            const va = a[sort.key], vb = b[sort.key];
            const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb));
            return sort.dir === 'asc' ? cmp : -cmp;
        });
        return list;
    }, [search, filterCo, filterBr, filterDrive, filterStatus, cgpaMin, cgpaMax, sort]);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safeP = Math.min(page, totalPages);
    const pageData = filtered.slice((safeP - 1) * PAGE_SIZE, safeP * PAGE_SIZE);

    const resetFilters = () => {
        setSearch(''); setFilterCo('All'); setFilterBr('All');
        setFilterDrive('All'); setFilterSts('All');
        setCgpaMin(''); setCgpaMax(''); setPage(1);
    };
    const activeFilterCount = [
        filterCo !== 'All', filterBr !== 'All', filterDrive !== 'All',
        filterStatus !== 'All', cgpaMin !== '', cgpaMax !== '',
    ].filter(Boolean).length;

    /* ── Pagination helpers ── */
    const pageBtns = () => {
        const arr = [];
        const start = Math.max(1, safeP - 2);
        const end = Math.min(totalPages, start + 4);
        for (let i = start; i <= end; i++) arr.push(i);
        return arr;
    };

    return (
        <DashboardLayout>
            <div className="am-page">

                {/* ── Header ── */}
                <div className="am-page-hdr">
                    <div>
                        <h1 className="am-page-title">Application Monitor</h1>
                        <p className="am-page-sub">Track all student applications across placement drives</p>
                    </div>
                </div>

                {/* ── Summary Cards ── */}
                <div className="am-summary-row">
                    <SummaryCard icon={RiBriefcaseLine} label="Total Applications" value={totalApps} colorCls="am-summary--blue" />
                    <SummaryCard icon={RiCheckboxCircleLine} label="Total Selected" value={totalSel} colorCls="am-summary--green" />
                    <SummaryCard icon={RiCloseCircleLine} label="Total Rejected" value={totalRej} colorCls="am-summary--red" />
                    <SummaryCard icon={RiGroupLine} label="Active Drives" value={activeDrives} colorCls="am-summary--indigo" />
                    <SummaryCard icon={RiStarLine} label="Avg CGPA (Selected)" value={avgCGPA} colorCls="am-summary--amber" sub="of selected candidates" />
                </div>

                {/* ── Toolbar ── */}
                <div className="am-toolbar">
                    <div className="am-search-wrap">
                        <RiSearchLine className="am-search-icon" />
                        <input
                            className="am-search"
                            placeholder="Search by student name…"
                            value={search}
                            onChange={e => { setSearch(e.target.value); setPage(1); }}
                        />
                        {search && (
                            <button className="am-search-clear" onClick={() => { setSearch(''); setPage(1); }}><RiCloseLine /></button>
                        )}
                    </div>

                    <div className="am-toolbar-right">
                        <select
                            className="am-sort-select"
                            value={sortIdx}
                            onChange={e => { setSortIdx(+e.target.value); setPage(1); }}
                        >
                            {SORT_OPTIONS.map((o, i) => <option key={i} value={i}>{o.label}</option>)}
                        </select>
                        <button
                            className={`am-filter-btn ${activeFilterCount ? 'am-filter-btn--active' : ''}`}
                            onClick={() => setFilterOpen(v => !v)}
                        >
                            <RiFilterLine /> Filters
                            {activeFilterCount > 0 && <span className="am-filter-count">{activeFilterCount}</span>}
                        </button>
                    </div>
                </div>

                {/* ── Filter Panel ── */}
                {filterOpen && (
                    <div className="am-filter-panel">
                        <div className="am-filter-grid">
                            {/* Company */}
                            <div className="am-filter-group">
                                <label className="am-filter-lbl">Company</label>
                                <select className="am-fselect" value={filterCo} onChange={e => { setFilterCo(e.target.value); setPage(1); }}>
                                    <option value="All">All Companies</option>
                                    {ALL_COMPANIES.map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            {/* Branch */}
                            <div className="am-filter-group">
                                <label className="am-filter-lbl">Branch</label>
                                <select className="am-fselect" value={filterBr} onChange={e => { setFilterBr(e.target.value); setPage(1); }}>
                                    <option value="All">All Branches</option>
                                    {ALL_BRANCHES.map(b => <option key={b}>{b}</option>)}
                                </select>
                            </div>
                            {/* Drive */}
                            <div className="am-filter-group">
                                <label className="am-filter-lbl">Placement Drive</label>
                                <select className="am-fselect" value={filterDrive} onChange={e => { setFilterDrive(e.target.value); setPage(1); }}>
                                    <option value="All">All Drives</option>
                                    {ALL_DRIVES.map(d => <option key={d}>{d}</option>)}
                                </select>
                            </div>
                            {/* Status */}
                            <div className="am-filter-group">
                                <label className="am-filter-lbl">Status</label>
                                <select className="am-fselect" value={filterStatus} onChange={e => { setFilterSts(e.target.value); setPage(1); }}>
                                    <option value="All">All Statuses</option>
                                    {ALL_STATUSES.map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>
                            {/* CGPA range */}
                            <div className="am-filter-group">
                                <label className="am-filter-lbl">Min CGPA</label>
                                <input type="number" min="0" max="10" step="0.1" placeholder="e.g. 7.5"
                                    className="am-fselect"
                                    value={cgpaMin} onChange={e => { setCgpaMin(e.target.value); setPage(1); }} />
                            </div>
                            <div className="am-filter-group">
                                <label className="am-filter-lbl">Max CGPA</label>
                                <input type="number" min="0" max="10" step="0.1" placeholder="e.g. 10"
                                    className="am-fselect"
                                    value={cgpaMax} onChange={e => { setCgpaMax(e.target.value); setPage(1); }} />
                            </div>
                        </div>

                        {activeFilterCount > 0 && (
                            <div className="am-filter-footer">
                                <button className="am-clear-btn" onClick={resetFilters}>
                                    <RiCloseLine /> Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Result count */}
                <p className="am-count">
                    Showing <strong>{Math.min(PAGE_SIZE, pageData.length)}</strong> of <strong>{filtered.length}</strong> applications
                    {filtered.length !== MOCK_APPS.length && ` (filtered from ${MOCK_APPS.length})`}
                </p>

                {/* ── Table ── */}
                {filtered.length === 0 ? (
                    <div className="am-empty">
                        <RiBriefcaseLine className="am-empty-icon" />
                        <p className="am-empty-title">No applications found</p>
                        <p className="am-empty-sub">Try adjusting your search or filters.</p>
                        <button className="am-reset-btn" onClick={resetFilters}><RiCloseLine /> Clear filters</button>
                    </div>
                ) : (
                    <div className="am-table-wrap">
                        <table className="am-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Student</th>
                                    <th>Branch</th>
                                    <th>CGPA</th>
                                    <th>Company</th>
                                    <th>Job Role</th>
                                    <th>Drive</th>
                                    <th>Applied On</th>
                                    <th>Interview</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pageData.map((a, idx) => (
                                    <tr key={a.id} className={`am-tr am-tr--${a.status.toLowerCase().replace(' ', '-')}`}>
                                        <td className="am-td-num">{(safeP - 1) * PAGE_SIZE + idx + 1}</td>
                                        <td>
                                            <div className="am-student-cell">
                                                <div className="am-avatar">{initials(a.student)}</div>
                                                <span className="am-student-name">{a.student}</span>
                                            </div>
                                        </td>
                                        <td className="am-td-sec">{a.branch}</td>
                                        <td>
                                            <span className={`am-cgpa ${a.cgpa >= 9 ? 'am-cgpa--high' : a.cgpa >= 8 ? 'am-cgpa--mid' : 'am-cgpa--low'}`}>
                                                {a.cgpa}
                                            </span>
                                        </td>
                                        <td className="am-td-bold">{a.company}</td>
                                        <td className="am-td-sec">{a.jobRole}</td>
                                        <td className="am-td-drive">{a.drive}</td>
                                        <td className="am-td-date">
                                            <RiCalendarLine className="am-cal-icon" />{fmtDate(a.appDate)}
                                        </td>
                                        <td className="am-td-date">
                                            {a.interviewDate
                                                ? <><RiCalendarLine className="am-cal-icon" />{fmtDate(a.interviewDate)}</>
                                                : <span className="am-td-none">—</span>}
                                        </td>
                                        <td>
                                            <span className={`am-badge ${STATUS_CLS[a.status] || ''}`}>{a.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* ── Pagination ── */}
                {totalPages > 1 && (
                    <div className="am-pagination">
                        <span className="am-page-info">Page {safeP} of {totalPages}</span>
                        <div className="am-page-btns">
                            <button
                                className="am-page-btn am-page-nav"
                                disabled={safeP === 1}
                                onClick={() => setPage(safeP - 1)}
                            ><RiArrowLeftLine /></button>

                            {pageBtns().map(p => (
                                <button
                                    key={p}
                                    className={`am-page-btn ${p === safeP ? 'am-page-btn--active' : ''}`}
                                    onClick={() => setPage(p)}
                                >{p}</button>
                            ))}

                            <button
                                className="am-page-btn am-page-nav"
                                disabled={safeP === totalPages}
                                onClick={() => setPage(safeP + 1)}
                            ><RiArrowRightLine /></button>
                        </div>
                    </div>
                )}

            </div>
        </DashboardLayout>
    );
}
