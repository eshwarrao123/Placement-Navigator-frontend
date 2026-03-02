import React, { useState, useMemo } from 'react';
import {
    RiSearchLine, RiFilterLine, RiCheckboxCircleLine, RiCloseCircleLine,
    RiEyeLine, RiBuildingLine, RiSortAsc, RiSortDesc, RiCloseLine,
    RiMailLine, RiCalendarLine, RiTimeLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './RecruiterApprovals.css';

/* ─── Mock Data ─── */
const SEED = [
    {
        id: 1, company: 'TechNova Solutions', recruiter: 'Rajesh Mehta',
        email: 'rajesh.mehta@technova.in', industry: 'Information Technology',
        regDate: '2026-02-10', status: 'Pending',
        desc: 'Leading software product company with 500+ employees. Focus on enterprise SaaS solutions.',
        website: 'technova.in',
    },
    {
        id: 2, company: 'FinCore Analytics', recruiter: 'Priya Sharma',
        email: 'priya@fincore.com', industry: 'FinTech',
        regDate: '2026-02-12', status: 'Approved',
        desc: 'AI-driven financial analytics platform. Hiring for data and ML roles.',
        website: 'fincore.com',
    },
    {
        id: 3, company: 'CloudEdge Systems', recruiter: 'Amit Bose',
        email: 'amit.bose@cloudedge.io', industry: 'Cloud Infrastructure',
        regDate: '2026-02-14', status: 'Pending',
        desc: 'Multi-cloud infrastructure provider expanding into the Indian market.',
        website: 'cloudedge.io',
    },
    {
        id: 4, company: 'HealthSync Inc.', recruiter: 'Divya Nair',
        email: 'divya.nair@healthsync.co', industry: 'HealthTech',
        regDate: '2026-02-18', status: 'Rejected',
        desc: 'Digital health records platform for hospitals. Did not meet placement cell criteria.',
        website: 'healthsync.co',
    },
    {
        id: 5, company: 'Buildex Infra Pvt Ltd', recruiter: 'Suresh Kumar',
        email: 'suresh@buildex.co.in', industry: 'Construction Tech',
        regDate: '2026-02-20', status: 'Pending',
        desc: 'Construction management platform for large infrastructure projects.',
        website: 'buildex.co.in',
    },
    {
        id: 6, company: 'RetailSpark', recruiter: 'Ananya Gupta',
        email: 'ananya@retailspark.in', industry: 'E-Commerce',
        regDate: '2026-02-22', status: 'Approved',
        desc: 'D2C e-commerce enablement platform. Hiring for tech and analytics.',
        website: 'retailspark.in',
    },
    {
        id: 7, company: 'CyberShield Labs', recruiter: 'Vikram Rao',
        email: 'vikram@cybershield.io', industry: 'Cybersecurity',
        regDate: '2026-02-25', status: 'Pending',
        desc: 'Endpoint protection and threat intelligence company based in Bengaluru.',
        website: 'cybershield.io',
    },
    {
        id: 8, company: 'EduTech World', recruiter: 'Neha Patel',
        email: 'neha.patel@edutechworld.in', industry: 'EdTech',
        regDate: '2026-02-28', status: 'Pending',
        desc: 'Online learning platform offering certification courses in emerging tech.',
        website: 'edutechworld.in',
    },
];

function fmtDate(d) {
    const [y, m, day] = d.split('-').map(Number);
    return new Date(y, m - 1, day).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
function initials(name) { return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2); }

const STATUS_LIST = ['All', 'Pending', 'Approved', 'Rejected'];
const INDUSTRY_LIST = ['All', ...new Set(SEED.map(r => r.industry))];

/* ─── View Modal ─── */
function ViewModal({ rec, onApprove, onReject, onClose }) {
    if (!rec) return null;
    return (
        <div className="ra-modal-bd" onClick={onClose}>
            <div className="ra-modal" onClick={e => e.stopPropagation()}>
                <button className="ra-modal-close" onClick={onClose}><RiCloseLine /></button>

                <div className="ra-modal-hdr">
                    <div className="ra-avatar ra-avatar--lg">{initials(rec.recruiter)}</div>
                    <div>
                        <h2 className="ra-modal-company">{rec.company}</h2>
                        <p className="ra-modal-industry">{rec.industry}</p>
                    </div>
                    <span className={`ra-badge ra-badge--${rec.status.toLowerCase()}`}>{rec.status}</span>
                </div>

                <div className="ra-modal-grid">
                    <div className="ra-modal-field">
                        <label className="ra-modal-lbl">Recruiter</label>
                        <p className="ra-modal-val">{rec.recruiter}</p>
                    </div>
                    <div className="ra-modal-field">
                        <label className="ra-modal-lbl"><RiMailLine /> Email</label>
                        <p className="ra-modal-val"><a href={`mailto:${rec.email}`}>{rec.email}</a></p>
                    </div>
                    <div className="ra-modal-field">
                        <label className="ra-modal-lbl">Website</label>
                        <p className="ra-modal-val"><a href={`https://${rec.website}`} target="_blank" rel="noreferrer">{rec.website}</a></p>
                    </div>
                    <div className="ra-modal-field">
                        <label className="ra-modal-lbl"><RiCalendarLine /> Registered</label>
                        <p className="ra-modal-val">{fmtDate(rec.regDate)}</p>
                    </div>
                </div>

                <div className="ra-modal-desc">
                    <label className="ra-modal-lbl">Company Description</label>
                    <p className="ra-modal-desc-text">{rec.desc}</p>
                </div>

                {rec.status === 'Pending' && (
                    <div className="ra-modal-actions">
                        <button className="ra-action-btn ra-action-btn--reject" onClick={() => { onReject(rec.id); onClose(); }}>
                            <RiCloseCircleLine /> Reject
                        </button>
                        <button className="ra-action-btn ra-action-btn--approve" onClick={() => { onApprove(rec.id); onClose(); }}>
                            <RiCheckboxCircleLine /> Approve
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
export default function RecruiterApprovals() {
    const [records, setRecords] = useState(SEED);
    const [search, setSearch] = useState('');
    const [filterStatus, setFltrSts] = useState('All');
    const [filterIndustry, setFltrInd] = useState('All');
    const [sortDir, setSortDir] = useState('desc'); // 'asc' | 'desc'
    const [viewId, setViewId] = useState(null);
    const [filterOpen, setFilterOpen] = useState(false);

    const approve = (id) => setRecords(p => p.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
    const reject = (id) => setRecords(p => p.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));

    /* Counts */
    const pending = records.filter(r => r.status === 'Pending').length;
    const approved = records.filter(r => r.status === 'Approved').length;
    const rejected = records.filter(r => r.status === 'Rejected').length;

    /* Filtered + sorted list */
    const displayed = useMemo(() => {
        let list = records;
        if (search) list = list.filter(r => r.company.toLowerCase().includes(search.toLowerCase()) || r.recruiter.toLowerCase().includes(search.toLowerCase()));
        if (filterStatus !== 'All') list = list.filter(r => r.status === filterStatus);
        if (filterIndustry !== 'All') list = list.filter(r => r.industry === filterIndustry);
        list = [...list].sort((a, b) => {
            const cmp = a.regDate.localeCompare(b.regDate);
            return sortDir === 'asc' ? cmp : -cmp;
        });
        return list;
    }, [records, search, filterStatus, filterIndustry, sortDir]);

    const activeFilters = (filterStatus !== 'All' ? 1 : 0) + (filterIndustry !== 'All' ? 1 : 0);
    const viewRec = records.find(r => r.id === viewId);

    return (
        <DashboardLayout>
            <div className="ra-page">

                {/* ── Header ── */}
                <div className="ra-page-hdr">
                    <div>
                        <h1 className="ra-page-title">Recruiter Approvals</h1>
                        <p className="ra-page-sub">Review and manage recruiter registrations</p>
                    </div>
                    <div className="ra-hdr-stats">
                        {[
                            { label: 'Pending', val: pending, cls: 'ra-hs--pending' },
                            { label: 'Approved', val: approved, cls: 'ra-hs--approved' },
                            { label: 'Rejected', val: rejected, cls: 'ra-hs--rejected' },
                        ].map(s => (
                            <button
                                key={s.label}
                                className={`ra-hs ${s.cls} ${filterStatus === s.label ? 'ra-hs--active' : ''}`}
                                onClick={() => setFltrSts(f => f === s.label ? 'All' : s.label)}
                            >
                                <span className="ra-hs-val">{s.val}</span>
                                <span className="ra-hs-lbl">{s.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── Toolbar ── */}
                <div className="ra-toolbar">
                    <div className="ra-search-wrap">
                        <RiSearchLine className="ra-search-icon" />
                        <input
                            className="ra-search"
                            placeholder="Search by company or recruiter…"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                        {search && (
                            <button className="ra-search-clear" onClick={() => setSearch('')}><RiCloseLine /></button>
                        )}
                    </div>

                    <div className="ra-toolbar-right">
                        <button className={`ra-filter-btn ${activeFilters ? 'ra-filter-btn--active' : ''}`} onClick={() => setFilterOpen(v => !v)}>
                            <RiFilterLine />
                            Filters
                            {activeFilters > 0 && <span className="ra-filter-count">{activeFilters}</span>}
                        </button>
                        <button
                            className="ra-sort-btn"
                            onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
                            title={`Sort by date: ${sortDir === 'asc' ? 'Oldest first' : 'Newest first'}`}
                        >
                            {sortDir === 'asc' ? <RiSortAsc /> : <RiSortDesc />}
                            Date {sortDir === 'asc' ? '↑' : '↓'}
                        </button>
                    </div>
                </div>

                {/* Filter panel */}
                {filterOpen && (
                    <div className="ra-filter-panel">
                        <div className="ra-filter-group">
                            <label className="ra-filter-lbl">Status</label>
                            <div className="ra-filter-pills">
                                {STATUS_LIST.map(s => (
                                    <button
                                        key={s}
                                        className={`ra-pill ${filterStatus === s ? 'ra-pill--on' : ''}`}
                                        onClick={() => setFltrSts(s)}
                                    >{s}</button>
                                ))}
                            </div>
                        </div>
                        <div className="ra-filter-group">
                            <label className="ra-filter-lbl">Industry</label>
                            <select className="ra-select" value={filterIndustry} onChange={e => setFltrInd(e.target.value)}>
                                {INDUSTRY_LIST.map(i => <option key={i}>{i}</option>)}
                            </select>
                        </div>
                        {activeFilters > 0 && (
                            <button className="ra-clear-btn" onClick={() => { setFltrSts('All'); setFltrInd('All'); }}>
                                <RiCloseLine /> Clear all
                            </button>
                        )}
                    </div>
                )}

                {/* ── Result count ── */}
                <p className="ra-count">
                    Showing <strong>{displayed.length}</strong> of {records.length} registrations
                </p>

                {/* ── Desktop Table ── */}
                {displayed.length === 0 ? (
                    <div className="ra-empty">
                        <RiBuildingLine className="ra-empty-icon" />
                        <p className="ra-empty-title">No registrations found</p>
                        <p className="ra-empty-sub">Try adjusting your search or filters.</p>
                    </div>
                ) : (
                    <>
                        <div className="ra-table-wrap">
                            <table className="ra-table">
                                <thead>
                                    <tr>
                                        <th>Company</th>
                                        <th>Recruiter</th>
                                        <th>Email</th>
                                        <th>Industry</th>
                                        <th
                                            className="ra-th-sort"
                                            onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
                                        >
                                            Reg. Date {sortDir === 'asc' ? <RiSortAsc /> : <RiSortDesc />}
                                        </th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displayed.map(r => (
                                        <tr key={r.id} className="ra-tr">
                                            <td>
                                                <div className="ra-td-company">
                                                    <div className="ra-avatar">{initials(r.recruiter)}</div>
                                                    <div>
                                                        <p className="ra-company-name">{r.company}</p>
                                                        <p className="ra-industry-tag">{r.industry}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="ra-td-text">{r.recruiter}</td>
                                            <td className="ra-td-email"><a href={`mailto:${r.email}`}>{r.email}</a></td>
                                            <td className="ra-td-text">{r.industry}</td>
                                            <td className="ra-td-date">
                                                <RiCalendarLine className="ra-cal-icon" />{fmtDate(r.regDate)}
                                            </td>
                                            <td>
                                                <span className={`ra-badge ra-badge--${r.status.toLowerCase()}`}>{r.status}</span>
                                            </td>
                                            <td>
                                                <div className="ra-td-actions">
                                                    <button className="ra-act-btn ra-act-view" onClick={() => setViewId(r.id)} title="View Details">
                                                        <RiEyeLine />
                                                    </button>
                                                    {r.status === 'Pending' && (
                                                        <>
                                                            <button className="ra-act-btn ra-act-approve" onClick={() => approve(r.id)} title="Approve">
                                                                <RiCheckboxCircleLine />
                                                            </button>
                                                            <button className="ra-act-btn ra-act-reject" onClick={() => reject(r.id)} title="Reject">
                                                                <RiCloseCircleLine />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* ── Mobile Cards ── */}
                        <div className="ra-cards">
                            {displayed.map(r => (
                                <div key={r.id} className={`ra-card ra-card--${r.status.toLowerCase()}`}>
                                    <div className="ra-card-top">
                                        <div className="ra-card-name-row">
                                            <div className="ra-avatar">{initials(r.recruiter)}</div>
                                            <div>
                                                <p className="ra-company-name">{r.company}</p>
                                                <p className="ra-industry-tag">{r.recruiter}</p>
                                            </div>
                                        </div>
                                        <span className={`ra-badge ra-badge--${r.status.toLowerCase()}`}>{r.status}</span>
                                    </div>
                                    <div className="ra-card-meta">
                                        <span className="ra-card-meta-item"><RiMailLine />{r.email}</span>
                                        <span className="ra-card-meta-item"><RiCalendarLine />{fmtDate(r.regDate)}</span>
                                    </div>
                                    <div className="ra-card-acts">
                                        <button className="ra-action-btn ra-action-btn--view" onClick={() => setViewId(r.id)}>
                                            <RiEyeLine /> View
                                        </button>
                                        {r.status === 'Pending' && (
                                            <>
                                                <button className="ra-action-btn ra-action-btn--reject" onClick={() => reject(r.id)}>
                                                    <RiCloseCircleLine /> Reject
                                                </button>
                                                <button className="ra-action-btn ra-action-btn--approve" onClick={() => approve(r.id)}>
                                                    <RiCheckboxCircleLine /> Approve
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {/* ── View Modal ── */}
                {viewId && (
                    <ViewModal
                        rec={viewRec}
                        onApprove={approve}
                        onReject={reject}
                        onClose={() => setViewId(null)}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
