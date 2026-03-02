import React, { useState, useMemo } from 'react';
import {
    RiAddLine, RiSearchLine, RiCloseLine, RiFilterLine,
    RiEditLine, RiDeleteBinLine, RiCalendarLine, RiTimeLine,
    RiCheckboxCircleLine, RiCloseCircleLine, RiStarLine,
    RiMoneyDollarCircleLine, RiGroupLine, RiBriefcaseLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './InternshipTracking.css';

/* ═══════════════════════════════════════════
   MOCK DATA (18 records)
═══════════════════════════════════════════ */
const SEED = [
    { id: 1, student: 'Arjun Sharma', branch: 'Computer Science', company: 'Google', role: 'SWE Intern', stipend: 60000, startDate: '2025-12-01', endDate: '2026-02-28', status: 'Completed', ppo: true },
    { id: 2, student: 'Sneha Iyer', branch: 'Information Technology', company: 'Microsoft', role: 'Product Intern', stipend: 55000, startDate: '2026-01-10', endDate: '2026-04-10', status: 'Ongoing', ppo: false },
    { id: 3, student: 'Meera Krishnan', branch: 'Data Science', company: 'FinCore Analytics', role: 'Data Science Intern', stipend: 40000, startDate: '2025-11-15', endDate: '2026-02-15', status: 'Completed', ppo: true },
    { id: 4, student: 'Rahul Bose', branch: 'Computer Science', company: 'Amazon', role: 'Cloud Intern', stipend: 50000, startDate: '2026-02-01', endDate: '2026-04-30', status: 'Ongoing', ppo: false },
    { id: 5, student: 'Vikram Singh', branch: 'Computer Science', company: 'CyberShield Labs', role: 'Security Intern', stipend: 35000, startDate: '2025-12-15', endDate: '2026-03-15', status: 'Ongoing', ppo: false },
    { id: 6, student: 'Priya Menon', branch: 'Electronics', company: 'RetailSpark', role: 'UI/UX Intern', stipend: 30000, startDate: '2025-10-01', endDate: '2025-12-31', status: 'Completed', ppo: true },
    { id: 7, student: 'Karan Mehta', branch: 'Information Technology', company: 'Google', role: 'DevRel Intern', stipend: 58000, startDate: '2026-01-15', endDate: '2026-04-15', status: 'Ongoing', ppo: true },
    { id: 8, student: 'Anjali Patel', branch: 'Computer Science', company: 'Microsoft', role: 'Backend Intern', stipend: 52000, startDate: '2025-11-01', endDate: '2026-01-31', status: 'Completed', ppo: false },
    { id: 9, student: 'Rohan Das', branch: 'Data Science', company: 'FinCore Analytics', role: 'ML Intern', stipend: 45000, startDate: '2026-02-15', endDate: '2026-05-15', status: 'Ongoing', ppo: false },
    { id: 10, student: 'Divya Nair', branch: 'Computer Science', company: 'Amazon', role: 'SDE Intern', stipend: 55000, startDate: '2025-09-01', endDate: '2025-11-30', status: 'Completed', ppo: true },
    { id: 11, student: 'Siddharth Rao', branch: 'Mechanical', company: 'RetailSpark', role: 'Operations Intern', stipend: 22000, startDate: '2025-12-01', endDate: '2026-01-15', status: 'Cancelled', ppo: false },
    { id: 12, student: 'Pooja Gupta', branch: 'Information Technology', company: 'Google', role: 'Frontend Intern', stipend: 56000, startDate: '2026-01-20', endDate: '2026-04-20', status: 'Ongoing', ppo: false },
    { id: 13, student: 'Nikhil Verma', branch: 'Computer Science', company: 'CyberShield Labs', role: 'Penetration Test Intern', stipend: 32000, startDate: '2025-11-10', endDate: '2026-02-10', status: 'Completed', ppo: false },
    { id: 14, student: 'Aisha Khan', branch: 'Data Science', company: 'Microsoft', role: 'Data Engineering Intern', stipend: 50000, startDate: '2026-02-01', endDate: '2026-06-01', status: 'Ongoing', ppo: true },
    { id: 15, student: 'Suresh Kumar', branch: 'Information Technology', company: 'Amazon', role: 'Cloud Support Intern', stipend: 38000, startDate: '2025-10-15', endDate: '2025-12-15', status: 'Completed', ppo: false },
    { id: 16, student: 'Kavita Sharma', branch: 'Electronics', company: 'FinCore Analytics', role: 'Analytics Intern', stipend: 36000, startDate: '2025-12-20', endDate: '2026-03-20', status: 'Ongoing', ppo: false },
    { id: 17, student: 'Manish Tiwari', branch: 'Computer Science', company: 'RetailSpark', role: 'Growth Hack Intern', stipend: 28000, startDate: '2025-11-05', endDate: '2026-01-05', status: 'Cancelled', ppo: false },
    { id: 18, student: 'Riya Joshi', branch: 'Data Science', company: 'Google', role: 'Research Intern', stipend: 62000, startDate: '2026-02-10', endDate: '2026-05-10', status: 'Ongoing', ppo: true },
];

const COMPANIES = ['All', ...new Set(SEED.map(r => r.company))].sort((a, b) => a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b));
const BRANCHES = ['All', ...new Set(SEED.map(r => r.branch))].sort((a, b) => a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b));
const STATUSES = ['All', 'Ongoing', 'Completed', 'Cancelled'];

const EMPTY_FORM = {
    student: '', branch: 'Computer Science', company: '', role: '',
    stipend: '', startDate: '', endDate: '', status: 'Ongoing', ppo: false,
};

function fmtDate(d) {
    if (!d) return '—';
    const [y, m, dy] = d.split('-').map(Number);
    return new Date(y, m - 1, dy).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
function fmtStipend(n) { return `₹${Number(n).toLocaleString('en-IN')}`; }
function initials(name) { return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase(); }

let nextId = SEED.length + 1;

/* ─── Summary card ─── */
function SummaryCard({ icon: Icon, label, value, colorCls }) {
    return (
        <div className={`it-summary ${colorCls}`}>
            <div className="it-summary-icon"><Icon /></div>
            <div>
                <p className="it-summary-val">{value}</p>
                <p className="it-summary-lbl">{label}</p>
            </div>
        </div>
    );
}

/* ─── Form Modal ─── */
function InternshipForm({ initial, onSave, onClose }) {
    const [f, setF] = useState(initial || EMPTY_FORM);
    const [err, setErr] = useState({});
    const isEdit = !!initial?.id;

    const set = k => e => setF(p => ({ ...p, [k]: e.target.value }));
    const validate = () => {
        const e = {};
        if (!f.student.trim()) e.student = 'Required';
        if (!f.company.trim()) e.company = 'Required';
        if (!f.role.trim()) e.role = 'Required';
        if (!f.startDate) e.startDate = 'Required';
        if (!f.endDate) e.endDate = 'Required';
        if (!f.stipend || isNaN(f.stipend) || +f.stipend < 0) e.stipend = 'Enter valid amount';
        if (f.startDate && f.endDate && f.endDate <= f.startDate) e.endDate = 'Must be after start date';
        return e;
    };
    const submit = () => {
        const e = validate();
        if (Object.keys(e).length) { setErr(e); return; }
        onSave({ ...f, stipend: +f.stipend });
    };

    const Inp = ({ k, type = 'text', placeholder, ...rest }) => (
        <div className={`it-field ${err[k] ? 'it-field--err' : ''}`}>
            <input
                type={type} placeholder={placeholder}
                className="it-input" value={f[k]}
                onChange={set(k)} onFocus={() => setErr(p => ({ ...p, [k]: '' }))}
                {...rest}
            />
            {err[k] && <span className="it-err">{err[k]}</span>}
        </div>
    );

    return (
        <div className="it-modal-bd" onClick={onClose}>
            <div className="it-modal" onClick={e => e.stopPropagation()}>
                <button className="it-modal-close" onClick={onClose}><RiCloseLine /></button>
                <h2 className="it-modal-title">{isEdit ? 'Edit Internship' : 'Add Internship Record'}</h2>
                <div className="it-form">
                    <div className="it-form-row it-form-row--2">
                        <div className="it-field-wrap">
                            <label className="it-lbl">Student Name *</label>
                            <Inp k="student" placeholder="e.g. Arjun Sharma" />
                        </div>
                        <div className="it-field-wrap">
                            <label className="it-lbl">Branch *</label>
                            <select className="it-input" value={f.branch} onChange={set('branch')}>
                                {BRANCHES.filter(b => b !== 'All').map(b => <option key={b}>{b}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="it-form-row it-form-row--2">
                        <div className="it-field-wrap">
                            <label className="it-lbl">Company *</label>
                            <div className={`it-field ${err.company ? 'it-field--err' : ''}`}>
                                <input className="it-input" placeholder="Company name" value={f.company}
                                    onChange={set('company')} onFocus={() => setErr(p => ({ ...p, company: '' }))} />
                                {err.company && <span className="it-err">{err.company}</span>}
                            </div>
                        </div>
                        <div className="it-field-wrap">
                            <label className="it-lbl">Internship Role *</label>
                            <div className={`it-field ${err.role ? 'it-field--err' : ''}`}>
                                <input className="it-input" placeholder="e.g. SWE Intern" value={f.role}
                                    onChange={set('role')} onFocus={() => setErr(p => ({ ...p, role: '' }))} />
                                {err.role && <span className="it-err">{err.role}</span>}
                            </div>
                        </div>
                    </div>
                    <div className="it-form-row it-form-row--3">
                        <div className="it-field-wrap">
                            <label className="it-lbl">Monthly Stipend (₹) *</label>
                            <div className={`it-field ${err.stipend ? 'it-field--err' : ''}`}>
                                <input type="number" className="it-input" placeholder="e.g. 40000" value={f.stipend}
                                    onChange={set('stipend')} onFocus={() => setErr(p => ({ ...p, stipend: '' }))} />
                                {err.stipend && <span className="it-err">{err.stipend}</span>}
                            </div>
                        </div>
                        <div className="it-field-wrap">
                            <label className="it-lbl">Start Date *</label>
                            <div className={`it-field ${err.startDate ? 'it-field--err' : ''}`}>
                                <input type="date" className="it-input" value={f.startDate}
                                    onChange={set('startDate')} onFocus={() => setErr(p => ({ ...p, startDate: '' }))} />
                                {err.startDate && <span className="it-err">{err.startDate}</span>}
                            </div>
                        </div>
                        <div className="it-field-wrap">
                            <label className="it-lbl">End Date *</label>
                            <div className={`it-field ${err.endDate ? 'it-field--err' : ''}`}>
                                <input type="date" className="it-input" value={f.endDate}
                                    onChange={set('endDate')} onFocus={() => setErr(p => ({ ...p, endDate: '' }))} />
                                {err.endDate && <span className="it-err">{err.endDate}</span>}
                            </div>
                        </div>
                    </div>
                    <div className="it-form-row it-form-row--2">
                        <div className="it-field-wrap">
                            <label className="it-lbl">Status</label>
                            <select className="it-input" value={f.status} onChange={set('status')}>
                                <option>Ongoing</option>
                                <option>Completed</option>
                                <option>Cancelled</option>
                            </select>
                        </div>
                        <div className="it-field-wrap">
                            <label className="it-lbl">PPO Offered</label>
                            <div className="it-ppo-toggle">
                                <input type="checkbox" id="ppo-chk" checked={f.ppo}
                                    onChange={e => setF(p => ({ ...p, ppo: e.target.checked }))} />
                                <label htmlFor="ppo-chk" className="it-ppo-label">
                                    {f.ppo ? '✓ Yes — PPO Offered' : '✗ No PPO'}
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="it-modal-footer">
                    <button className="it-btn it-btn--ghost" onClick={onClose}>Cancel</button>
                    <button className="it-btn it-btn--primary" onClick={submit}>
                        {isEdit ? 'Save Changes' : 'Add Record'}
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function InternshipTracking() {
    const [records, setRecords] = useState(SEED);
    const [search, setSearch] = useState('');
    const [fCo, setFCo] = useState('All');
    const [fBr, setFBr] = useState('All');
    const [fSt, setFSt] = useState('All');
    const [fPPO, setFPPO] = useState('All');   // 'All' | 'Yes' | 'No'
    const [fFrom, setFFrom] = useState('');
    const [fTo, setFTo] = useState('');
    const [sortKey, setSortKey] = useState('startDate');
    const [sortDir, setSortDir] = useState('desc');
    const [filterOpen, setFO] = useState(false);
    const [form, setForm] = useState(null);  // null | 'new' | record obj

    /* Summary metrics */
    const total = records.length;
    const ongoing = records.filter(r => r.status === 'Ongoing').length;
    const completed = records.filter(r => r.status === 'Completed').length;
    const ppoCount = records.filter(r => r.ppo).length;
    const avgStipend = records.length
        ? Math.round(records.reduce((s, r) => s + r.stipend, 0) / records.length)
        : 0;

    const activeFilters = [fCo !== 'All', fBr !== 'All', fSt !== 'All', fPPO !== 'All', !!fFrom, !!fTo].filter(Boolean).length;
    const resetFilters = () => { setFCo('All'); setFBr('All'); setFSt('All'); setFPPO('All'); setFFrom(''); setFTo(''); };

    /* Filtered + sorted */
    const displayed = useMemo(() => {
        let list = records;
        if (search) list = list.filter(r => r.student.toLowerCase().includes(search.toLowerCase()));
        if (fCo !== 'All') list = list.filter(r => r.company === fCo);
        if (fBr !== 'All') list = list.filter(r => r.branch === fBr);
        if (fSt !== 'All') list = list.filter(r => r.status === fSt);
        if (fPPO !== 'All') list = list.filter(r => r.ppo === (fPPO === 'Yes'));
        if (fFrom) list = list.filter(r => r.startDate >= fFrom);
        if (fTo) list = list.filter(r => r.endDate <= fTo);
        return [...list].sort((a, b) => {
            const va = a[sortKey], vb = b[sortKey];
            const c = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb));
            return sortDir === 'asc' ? c : -c;
        });
    }, [records, search, fCo, fBr, fSt, fPPO, fFrom, fTo, sortKey, sortDir]);

    const cycleSort = key => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('desc'); }
    };
    const sortIcon = key => sortKey !== key ? '↕' : sortDir === 'asc' ? '↑' : '↓';

    const saveRecord = (f) => {
        if (f.id) setRecords(p => p.map(r => r.id === f.id ? { ...r, ...f } : r));
        else setRecords(p => [...p, { ...f, id: nextId++ }]);
        setForm(null);
    };
    const delRecord = id => { if (window.confirm('Delete this record?')) setRecords(p => p.filter(r => r.id !== id)); };
    const togglePPO = id => setRecords(p => p.map(r => r.id === id ? { ...r, ppo: !r.ppo } : r));

    const STATUS_CLS = { Ongoing: 'it-st--ongoing', Completed: 'it-st--completed', Cancelled: 'it-st--cancelled' };

    return (
        <DashboardLayout>
            <div className="it-page">

                {/* ── Header ── */}
                <div className="it-page-hdr">
                    <div>
                        <h1 className="it-page-title">Internship Tracking</h1>
                        <p className="it-page-sub">Monitor student internships, stipends and PPO conversions</p>
                    </div>
                    <button className="it-add-btn" onClick={() => setForm('new')}>
                        <RiAddLine /> Add Internship
                    </button>
                </div>

                {/* ── Summary Cards ── */}
                <div className="it-summary-row">
                    <SummaryCard icon={RiBriefcaseLine} label="Total Internships" value={total} colorCls="it-sum--blue" />
                    <SummaryCard icon={RiTimeLine} label="Ongoing" value={ongoing} colorCls="it-sum--amber" />
                    <SummaryCard icon={RiCheckboxCircleLine} label="Completed" value={completed} colorCls="it-sum--green" />
                    <SummaryCard icon={RiStarLine} label="PPO Conversions" value={ppoCount} colorCls="it-sum--indigo" />
                    <SummaryCard icon={RiMoneyDollarCircleLine} label="Avg Stipend/Month" value={fmtStipend(avgStipend)} colorCls="it-sum--teal" />
                </div>

                {/* ── Toolbar ── */}
                <div className="it-toolbar">
                    <div className="it-search-wrap">
                        <RiSearchLine className="it-search-icon" />
                        <input className="it-search" placeholder="Search by student name…"
                            value={search} onChange={e => setSearch(e.target.value)} />
                        {search && <button className="it-search-clear" onClick={() => setSearch('')}><RiCloseLine /></button>}
                    </div>
                    <div className="it-toolbar-right">
                        <button className={`it-filter-btn ${activeFilters ? 'it-filter-btn--on' : ''}`} onClick={() => setFO(v => !v)}>
                            <RiFilterLine /> Filters
                            {activeFilters > 0 && <span className="it-filter-count">{activeFilters}</span>}
                        </button>
                    </div>
                </div>

                {/* ── Filter Panel ── */}
                {filterOpen && (
                    <div className="it-filter-panel">
                        <div className="it-filter-grid">
                            <div className="it-fg">
                                <label className="it-fl">Company</label>
                                <select className="it-fs" value={fCo} onChange={e => setFCo(e.target.value)}>
                                    {COMPANIES.map(c => <option key={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="it-fg">
                                <label className="it-fl">Branch</label>
                                <select className="it-fs" value={fBr} onChange={e => setFBr(e.target.value)}>
                                    {BRANCHES.map(b => <option key={b}>{b}</option>)}
                                </select>
                            </div>
                            <div className="it-fg">
                                <label className="it-fl">Status</label>
                                <select className="it-fs" value={fSt} onChange={e => setFSt(e.target.value)}>
                                    {STATUSES.map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="it-fg">
                                <label className="it-fl">PPO Offered</label>
                                <select className="it-fs" value={fPPO} onChange={e => setFPPO(e.target.value)}>
                                    <option>All</option><option>Yes</option><option>No</option>
                                </select>
                            </div>
                            <div className="it-fg">
                                <label className="it-fl">Start From</label>
                                <input type="date" className="it-fs" value={fFrom} onChange={e => setFFrom(e.target.value)} />
                            </div>
                            <div className="it-fg">
                                <label className="it-fl">End Before</label>
                                <input type="date" className="it-fs" value={fTo} onChange={e => setFTo(e.target.value)} />
                            </div>
                        </div>
                        {activeFilters > 0 && (
                            <div className="it-filter-footer">
                                <button className="it-clear-btn" onClick={resetFilters}><RiCloseLine /> Clear filters</button>
                            </div>
                        )}
                    </div>
                )}

                <p className="it-count">Showing <strong>{displayed.length}</strong> of {records.length} internship records</p>

                {/* ── Table ── */}
                <div className="it-table-wrap">
                    <table className="it-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th className="it-th-sort" onClick={() => cycleSort('student')}>Student {sortIcon('student')}</th>
                                <th>Branch</th>
                                <th className="it-th-sort" onClick={() => cycleSort('company')}>Company {sortIcon('company')}</th>
                                <th>Role</th>
                                <th className="it-th-sort" onClick={() => cycleSort('stipend')}>Stipend {sortIcon('stipend')}</th>
                                <th className="it-th-sort" onClick={() => cycleSort('startDate')}>Start {sortIcon('startDate')}</th>
                                <th className="it-th-sort" onClick={() => cycleSort('endDate')}>End {sortIcon('endDate')}</th>
                                <th>Status</th>
                                <th>PPO</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayed.length === 0 ? (
                                <tr>
                                    <td colSpan={11} className="it-empty-row">
                                        No internship records found. Try adjusting your filters.
                                    </td>
                                </tr>
                            ) : displayed.map((r, i) => (
                                <tr key={r.id} className="it-tr">
                                    <td className="it-td-num">{i + 1}</td>
                                    <td>
                                        <div className="it-student-cell">
                                            <div className="it-avatar">{initials(r.student)}</div>
                                            <span className="it-student-name">{r.student}</span>
                                        </div>
                                    </td>
                                    <td className="it-td-sec">{r.branch}</td>
                                    <td className="it-td-bold">{r.company}</td>
                                    <td className="it-td-sec">{r.role}</td>
                                    <td className="it-td-stipend">{fmtStipend(r.stipend)}</td>
                                    <td className="it-td-date"><RiCalendarLine className="it-cal" />{fmtDate(r.startDate)}</td>
                                    <td className="it-td-date"><RiCalendarLine className="it-cal" />{fmtDate(r.endDate)}</td>
                                    <td>
                                        <span className={`it-st ${STATUS_CLS[r.status] || ''}`}>{r.status}</span>
                                    </td>
                                    <td>
                                        <button
                                            className={`it-ppo-btn ${r.ppo ? 'it-ppo-btn--yes' : 'it-ppo-btn--no'}`}
                                            onClick={() => togglePPO(r.id)}
                                            title="Toggle PPO"
                                        >
                                            {r.ppo ? <><RiCheckboxCircleLine /> PPO</> : '—'}
                                        </button>
                                    </td>
                                    <td>
                                        <div className="it-actions">
                                            <button className="it-act-btn it-act-edit" onClick={() => setForm(r)} title="Edit"><RiEditLine /></button>
                                            <button className="it-act-btn it-act-delete" onClick={() => delRecord(r.id)} title="Delete"><RiDeleteBinLine /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* ── Mobile Cards ── */}
                <div className="it-cards">
                    {displayed.map(r => (
                        <div key={r.id} className={`it-card it-card--${r.status.toLowerCase()}`}>
                            <div className="it-card-hdr">
                                <div className="it-student-cell">
                                    <div className="it-avatar">{initials(r.student)}</div>
                                    <div>
                                        <p className="it-student-name">{r.student}</p>
                                        <p className="it-td-sec">{r.branch}</p>
                                    </div>
                                </div>
                                <div className="it-card-badges">
                                    <span className={`it-st ${STATUS_CLS[r.status] || ''}`}>{r.status}</span>
                                    {r.ppo && <span className="it-ppo-tag">PPO</span>}
                                </div>
                            </div>
                            <p className="it-card-meta"><strong>{r.role}</strong> · {r.company}</p>
                            <p className="it-card-meta">{fmtStipend(r.stipend)}/mo · {fmtDate(r.startDate)} → {fmtDate(r.endDate)}</p>
                            <div className="it-card-actions">
                                <button className="it-btn it-btn--ghost it-btn--sm" onClick={() => setForm(r)}>
                                    <RiEditLine /> Edit
                                </button>
                                <button className={`it-btn it-btn--sm ${r.ppo ? 'it-btn--ppo-on' : 'it-btn--ppo-off'}`} onClick={() => togglePPO(r.id)}>
                                    <RiStarLine /> {r.ppo ? 'PPO ✓' : 'No PPO'}
                                </button>
                                <button className="it-btn it-btn--danger it-btn--sm" onClick={() => delRecord(r.id)}>
                                    <RiDeleteBinLine />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Form Modal ── */}
                {form !== null && (
                    <InternshipForm
                        initial={form === 'new' ? null : form}
                        onSave={saveRecord}
                        onClose={() => setForm(null)}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
