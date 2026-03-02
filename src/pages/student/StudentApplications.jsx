import React, { useState, useMemo } from 'react';
import {
    RiSearchLine,
    RiFilterLine,
    RiArrowUpLine,
    RiArrowDownLine,
    RiDeleteBinLine,
    RiCalendarLine,
    RiBuilding2Line,
    RiBriefcaseLine,
    RiMapPinLine,
    RiFileTextLine,
    RiArrowLeftLine,
    RiArrowRightLine,
    RiInboxLine,
    RiCloseLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useApplications } from '../../context/ApplicationsContext';
import './StudentApplications.css';

/* ═══════════════════════════════════════
   Constants
═══════════════════════════════════════ */
const STATUSES = [
    'All',
    'Applied',
    'Under Review',
    'Shortlisted',
    'Interview Scheduled',
    'Selected',
    'Rejected',
];

const STATUS_CONFIG = {
    'Applied': { cls: 'status--applied', dot: '#3B82F6' },
    'Under Review': { cls: 'status--review', dot: '#8B5CF6' },
    'Shortlisted': { cls: 'status--shortlisted', dot: '#F59E0B' },
    'Interview Scheduled': { cls: 'status--interview', dot: '#06B6D4' },
    'Selected': { cls: 'status--selected', dot: '#16A34A' },
    'Rejected': { cls: 'status--rejected', dot: '#DC2626' },
};

const PAGE_SIZE = 5;

/* ═══════════════════════════════════════
   Helpers
═══════════════════════════════════════ */
const fmtDate = (iso) =>
    iso
        ? new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
        : '—';

const fmtDateShort = (iso) =>
    iso
        ? new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
        : '—';

/* ── Status Badge ── */
function StatusBadge({ status }) {
    const cfg = STATUS_CONFIG[status] || {};
    return (
        <span className={`at-badge ${cfg.cls || ''}`}>
            <span className="at-badge-dot" style={{ background: cfg.dot }} />
            {status}
        </span>
    );
}

/* ═══════════════════════════════════════
   Main Page
═══════════════════════════════════════ */
export default function StudentApplications() {
    const { applications, removeApplication } = useApplications();

    const [search, setSearch] = useState('');
    const [statusTab, setTab] = useState('All');
    const [sortDir, setSort] = useState('desc');   // 'asc' | 'desc'
    const [page, setPage] = useState(1);

    /* ── Filter + sort ── */
    const filtered = useMemo(() => {
        let list = [...applications];

        // Status tab
        if (statusTab !== 'All') list = list.filter(a => a.status === statusTab);

        // Search
        if (search.trim()) {
            const q = search.toLowerCase();
            list = list.filter(a =>
                a.jobTitle.toLowerCase().includes(q) ||
                a.company.toLowerCase().includes(q)
            );
        }

        // Sort by appliedDate
        list.sort((a, b) => {
            const ta = new Date(a.appliedDate).getTime();
            const tb = new Date(b.appliedDate).getTime();
            return sortDir === 'desc' ? tb - ta : ta - tb;
        });

        return list;
    }, [applications, statusTab, search, sortDir]);

    /* ── Pagination ── */
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleTabChange = (tab) => { setTab(tab); setPage(1); };
    const handleSearch = (v) => { setSearch(v); setPage(1); };
    const toggleSort = () => { setSort(d => d === 'desc' ? 'asc' : 'desc'); setPage(1); };

    /* ── Status counts ── */
    const counts = useMemo(() => {
        const map = { All: applications.length };
        STATUSES.slice(1).forEach(s => {
            map[s] = applications.filter(a => a.status === s).length;
        });
        return map;
    }, [applications]);

    return (
        <DashboardLayout>
            <div className="at-page">

                {/* ── Page Header ── */}
                <div className="at-page-header">
                    <div>
                        <h1 className="at-page-title">My Applications</h1>
                        <p className="at-page-sub">
                            {applications.length} total · Track your placement journey
                        </p>
                    </div>
                </div>

                {/* ── Summary Stats ── */}
                <div className="at-stats-row">
                    {[
                        { label: 'Total', value: counts.All, color: '#3B82F6', bg: '#EFF6FF' },
                        { label: 'Shortlisted', value: counts['Shortlisted'], color: '#F59E0B', bg: '#FEF3C7' },
                        { label: 'Interviews', value: counts['Interview Scheduled'], color: '#06B6D4', bg: '#ECFEFF' },
                        { label: 'Selected', value: counts['Selected'], color: '#16A34A', bg: '#DCFCE7' },
                    ].map(({ label, value, color, bg }) => (
                        <div className="at-stat-card" key={label}>
                            <div className="at-stat-icon" style={{ background: bg, color }}>
                                <RiFileTextLine />
                            </div>
                            <div>
                                <p className="at-stat-value">{value}</p>
                                <p className="at-stat-label">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Status Tabs ── */}
                <div className="at-tabs-scroll">
                    <div className="at-tabs">
                        {STATUSES.map(s => (
                            <button
                                key={s}
                                className={`at-tab ${statusTab === s ? 'at-tab--active' : ''}`}
                                onClick={() => handleTabChange(s)}
                            >
                                {s}
                                {counts[s] > 0 && (
                                    <span className="at-tab-count">{counts[s]}</span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── Search + Sort toolbar ── */}
                <div className="at-toolbar">
                    <div className="at-search-wrap">
                        <RiSearchLine className="at-search-icon" />
                        <input
                            type="text"
                            className="at-search-input"
                            placeholder="Search job title or company…"
                            value={search}
                            onChange={e => handleSearch(e.target.value)}
                        />
                        {search && (
                            <button className="at-search-clear" onClick={() => handleSearch('')}>
                                <RiCloseLine />
                            </button>
                        )}
                    </div>

                    <button className="at-sort-btn" onClick={toggleSort} title="Sort by applied date">
                        <RiCalendarLine />
                        Date
                        {sortDir === 'desc'
                            ? <RiArrowDownLine className="at-sort-icon" />
                            : <RiArrowUpLine className="at-sort-icon" />
                        }
                    </button>
                </div>

                {/* ═══════════════════════════════════
            TABLE — desktop
        ═══════════════════════════════════ */}
                {filtered.length === 0 ? (
                    <div className="at-empty">
                        <RiInboxLine className="at-empty-icon" />
                        <p className="at-empty-title">No applications found</p>
                        <p className="at-empty-sub">
                            {statusTab !== 'All' || search
                                ? 'Try clearing your filters.'
                                : 'Go to the Jobs page and click "Apply Now" to get started.'}
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Desktop table */}
                        <div className="at-table-wrap">
                            <table className="at-table">
                                <thead className="at-thead">
                                    <tr>
                                        <th className="at-th at-th--title">Job Title</th>
                                        <th className="at-th">Company</th>
                                        <th className="at-th">Type</th>
                                        <th
                                            className="at-th at-th--sortable"
                                            onClick={toggleSort}
                                        >
                                            Applied Date
                                            {sortDir === 'desc'
                                                ? <RiArrowDownLine className="at-th-sort-icon" />
                                                : <RiArrowUpLine className="at-th-sort-icon" />
                                            }
                                        </th>
                                        <th className="at-th">Status</th>
                                        <th className="at-th">Interview</th>
                                        <th className="at-th at-th--actions" />
                                    </tr>
                                </thead>
                                <tbody>
                                    {paged.map((app, i) => (
                                        <tr
                                            key={app.id}
                                            className={`at-row ${i % 2 === 0 ? '' : 'at-row--alt'}`}
                                        >
                                            <td className="at-td at-td--title">
                                                <p className="at-job-title">{app.jobTitle}</p>
                                            </td>
                                            <td className="at-td">
                                                <div className="at-company-cell">
                                                    <div className="at-company-avatar">
                                                        {app.company.slice(0, 1)}
                                                    </div>
                                                    <span className="at-company-name">{app.company}</span>
                                                </div>
                                            </td>
                                            <td className="at-td">
                                                <span className="at-type-chip">
                                                    <RiBriefcaseLine /> {app.type}
                                                </span>
                                            </td>
                                            <td className="at-td at-td--date">
                                                {fmtDate(app.appliedDate)}
                                            </td>
                                            <td className="at-td">
                                                <StatusBadge status={app.status} />
                                            </td>
                                            <td className="at-td at-td--date">
                                                {app.interviewDate ? (
                                                    <span className="at-interview-date">
                                                        <RiCalendarLine />
                                                        {fmtDate(app.interviewDate)}
                                                    </span>
                                                ) : '—'}
                                            </td>
                                            <td className="at-td at-td--actions">
                                                <button
                                                    className="at-delete-btn"
                                                    onClick={() => removeApplication(app.id)}
                                                    title="Withdraw application"
                                                    aria-label="Withdraw application"
                                                >
                                                    <RiDeleteBinLine />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile cards */}
                        <div className="at-cards">
                            {paged.map(app => (
                                <div key={app.id} className="at-mobile-card">
                                    <div className="at-mc-header">
                                        <div className="at-mc-info">
                                            <p className="at-mc-title">{app.jobTitle}</p>
                                            <div className="at-mc-company">
                                                <div className="at-company-avatar at-company-avatar--sm">
                                                    {app.company.slice(0, 1)}
                                                </div>
                                                {app.company}
                                            </div>
                                        </div>
                                        <button
                                            className="at-delete-btn"
                                            onClick={() => removeApplication(app.id)}
                                            aria-label="Withdraw"
                                        >
                                            <RiDeleteBinLine />
                                        </button>
                                    </div>

                                    <div className="at-mc-meta">
                                        <span className="at-mc-meta-item">
                                            <RiMapPinLine /> {app.location}
                                        </span>
                                        <span className="at-mc-meta-item">
                                            <RiBriefcaseLine /> {app.type}
                                        </span>
                                        <span className="at-mc-meta-item">
                                            <RiCalendarLine /> {fmtDateShort(app.appliedDate)}
                                        </span>
                                    </div>

                                    <div className="at-mc-footer">
                                        <StatusBadge status={app.status} />
                                        {app.interviewDate && (
                                            <span className="at-interview-date">
                                                <RiCalendarLine /> {fmtDate(app.interviewDate)}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* ── Pagination ── */}
                        {totalPages > 1 && (
                            <div className="at-pagination">
                                <p className="at-pagination-info">
                                    Showing <b>{(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}</b> of <b>{filtered.length}</b>
                                </p>
                                <div className="at-pagination-btns">
                                    <button
                                        className="at-page-btn"
                                        disabled={page === 1}
                                        onClick={() => setPage(p => p - 1)}
                                        aria-label="Previous page"
                                    >
                                        <RiArrowLeftLine />
                                    </button>
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                                        <button
                                            key={n}
                                            className={`at-page-btn at-page-num ${page === n ? 'at-page-num--active' : ''}`}
                                            onClick={() => setPage(n)}
                                        >
                                            {n}
                                        </button>
                                    ))}
                                    <button
                                        className="at-page-btn"
                                        disabled={page === totalPages}
                                        onClick={() => setPage(p => p + 1)}
                                        aria-label="Next page"
                                    >
                                        <RiArrowRightLine />
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </DashboardLayout>
    );
}
