import React, { useState, useMemo } from 'react';
import {
    RiAddLine, RiCalendarLine, RiBuildingLine, RiGroupLine,
    RiEditLine, RiDeleteBinLine, RiEyeLine, RiCloseLine,
    RiSearchLine, RiFilterLine, RiCheckboxBlankCircleLine,
    RiTimeLine, RiMapPinLine, RiBookOpenLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './PlacementDrives.css';

/* ─── Constants ─── */
// Today = 2026-03-01 (from runtime Date, works in dev)
const TODAY_STR = new Date().toISOString().split('T')[0];

const APPROVED_COMPANIES = [
    'FinCore Analytics',
    'RetailSpark',
    'TechNova Solutions',
    'CloudEdge Systems',
    'CyberShield Labs',
    'EduTech World',
    'Google',
    'Microsoft',
    'Amazon',
];

const ALL_BRANCHES = ['Computer Science', 'Information Technology', 'Electronics', 'Electrical', 'Mechanical', 'Civil', 'Data Science', 'MBA'];
const DRIVE_TYPES = ['On-Campus', 'Off-Campus', 'Virtual'];

/* ─── Mock seed drives ─── */
const SEED_DRIVES = [
    {
        id: 1, title: 'SWE Internship Drive', company: 'Google',
        jobRole: 'Software Engineer Intern', driveType: 'On-Campus',
        branches: ['Computer Science', 'Information Technology'],
        minCGPA: '7.5', driveDate: '2026-03-10', regDeadline: '2026-03-07',
        description: 'On-campus recruitment for SWE internship positions. Focus on DSA and problem solving.',
        registeredStudents: 84,
    },
    {
        id: 2, title: 'Full-Stack Developer Drive', company: 'Microsoft',
        jobRole: 'Full-Stack Developer', driveType: 'Virtual',
        branches: ['Computer Science', 'Data Science', 'Information Technology'],
        minCGPA: '8.0', driveDate: '2026-03-01', regDeadline: '2026-02-26',
        description: 'Virtual placement drive for full-stack roles across Azure and M365 product teams.',
        registeredStudents: 62,
    },
    {
        id: 3, title: 'Data Science Recruitment', company: 'FinCore Analytics',
        jobRole: 'Data Analyst', driveType: 'On-Campus',
        branches: ['Computer Science', 'Data Science', 'Electronics'],
        minCGPA: '7.0', driveDate: '2026-02-20', regDeadline: '2026-02-15',
        description: 'Hiring data analysts for their growing fintech analytics platforms.',
        registeredStudents: 45,
    },
    {
        id: 4, title: 'Cloud Engineer Hiring', company: 'Amazon',
        jobRole: 'Cloud Infrastructure Engineer', driveType: 'Off-Campus',
        branches: ['Computer Science', 'Information Technology', 'Electronics'],
        minCGPA: '7.5', driveDate: '2026-03-20', regDeadline: '2026-03-15',
        description: 'AWS expansion drive for cloud infra engineers. Strong networking background preferred.',
        registeredStudents: 38,
    },
    {
        id: 5, title: 'Cybersecurity Analyst Drive', company: 'CyberShield Labs',
        jobRole: 'Security Analyst', driveType: 'Virtual',
        branches: ['Computer Science', 'Information Technology'],
        minCGPA: '7.0', driveDate: '2026-04-05', regDeadline: '2026-03-28',
        description: 'Recruiting cybersecurity analysts for their threat intelligence team.',
        registeredStudents: 29,
    },
];

/* ─── Mock participants ─── */
const MOCK_PARTICIPANTS = [
    { name: 'Arjun Sharma', branch: 'Computer Science', cgpa: 9.1, status: 'Shortlisted' },
    { name: 'Sneha Iyer', branch: 'Information Technology', cgpa: 9.4, status: 'Selected' },
    { name: 'Meera Krishnan', branch: 'Data Science', cgpa: 9.2, status: 'Pending' },
    { name: 'Rahul Bose', branch: 'Computer Science', cgpa: 8.5, status: 'Interviewed' },
    { name: 'Vikram Singh', branch: 'Computer Science', cgpa: 8.8, status: 'Pending' },
    { name: 'Priya Menon', branch: 'Electronics', cgpa: 8.3, status: 'Shortlisted' },
];

/* ─── Helpers ─── */
function fmtDate(d) {
    const [y, m, day] = d.split('-').map(Number);
    return new Date(y, m - 1, day).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function calcStatus(driveDate) {
    if (driveDate < TODAY_STR) return 'Completed';
    if (driveDate === TODAY_STR) return 'Ongoing';
    return 'Upcoming';
}

function initials(name) { return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase(); }

const EMPTY_FORM = {
    title: '', company: '', jobRole: '', driveType: 'On-Campus',
    branches: [], minCGPA: '', driveDate: '', regDeadline: '', description: '',
};

/* ─── Branch multi-select chip ─── */
function BranchPicker({ selected, onChange }) {
    return (
        <div className="pd-branch-picker">
            {ALL_BRANCHES.map(b => (
                <button
                    key={b} type="button"
                    className={`pd-branch-chip ${selected.includes(b) ? 'pd-branch-chip--on' : ''}`}
                    onClick={() => onChange(selected.includes(b) ? selected.filter(x => x !== b) : [...selected, b])}
                >
                    {selected.includes(b) ? '✓ ' : ''}{b}
                </button>
            ))}
        </div>
    );
}

/* ─── Drive Form Modal ─── */
function DriveFormModal({ initial, onSave, onClose }) {
    const [form, setForm] = useState(initial || EMPTY_FORM);
    const [errors, setErrors] = useState({});
    const isEdit = !!initial?.id;

    const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

    const validate = () => {
        const e = {};
        if (!form.title.trim()) e.title = 'Drive title is required.';
        if (!form.company) e.company = 'Select a company.';
        if (!form.jobRole.trim()) e.jobRole = 'Job role is required.';
        if (!form.driveDate) e.driveDate = 'Drive date is required.';
        if (!form.regDeadline) e.regDeadline = 'Registration deadline is required.';
        if (form.branches.length === 0) e.branches = 'Select at least one branch.';
        if (!form.minCGPA || isNaN(form.minCGPA) || +form.minCGPA < 0 || +form.minCGPA > 10)
            e.minCGPA = 'Enter a valid CGPA (0–10).';
        if (form.regDeadline && form.driveDate && form.regDeadline >= form.driveDate)
            e.regDeadline = 'Deadline must be before drive date.';
        return e;
    };

    const submit = () => {
        const e = validate();
        if (Object.keys(e).length) { setErrors(e); return; }
        onSave(form);
    };

    const Field = ({ label, err, req, children }) => (
        <div className="pd-field">
            <label className="pd-lbl">{label}{req && <span className="pd-req">*</span>}</label>
            {children}
            {err && <p className="pd-err">{err}</p>}
        </div>
    );

    return (
        <div className="pd-modal-bd" onClick={onClose}>
            <div className="pd-modal" onClick={e => e.stopPropagation()}>
                <button className="pd-modal-close" onClick={onClose}><RiCloseLine /></button>
                <h2 className="pd-modal-title">{isEdit ? 'Edit Drive' : 'Create Placement Drive'}</h2>
                <p className="pd-modal-sub">Fill in the details for the placement drive</p>

                <div className="pd-form">
                    {/* Row 1 */}
                    <div className="pd-form-row pd-form-row--2">
                        <Field label="Drive Title" req err={errors.title}>
                            <input className={`pd-input ${errors.title ? 'pd-input--err' : ''}`}
                                placeholder="e.g. SWE Hiring Drive 2026"
                                value={form.title} onChange={set('title')}
                                onFocus={() => setErrors(v => ({ ...v, title: '' }))} />
                        </Field>
                        <Field label="Company Name" req err={errors.company}>
                            <select className={`pd-select ${errors.company ? 'pd-input--err' : ''}`}
                                value={form.company} onChange={set('company')}
                                onFocus={() => setErrors(v => ({ ...v, company: '' }))}>
                                <option value="">— Select Company —</option>
                                {APPROVED_COMPANIES.map(c => <option key={c}>{c}</option>)}
                            </select>
                        </Field>
                    </div>

                    {/* Row 2 */}
                    <div className="pd-form-row pd-form-row--2">
                        <Field label="Job Role" req err={errors.jobRole}>
                            <input className={`pd-input ${errors.jobRole ? 'pd-input--err' : ''}`}
                                placeholder="e.g. Software Engineer"
                                value={form.jobRole} onChange={set('jobRole')}
                                onFocus={() => setErrors(v => ({ ...v, jobRole: '' }))} />
                        </Field>
                        <Field label="Drive Type" req>
                            <select className="pd-select" value={form.driveType} onChange={set('driveType')}>
                                {DRIVE_TYPES.map(t => <option key={t}>{t}</option>)}
                            </select>
                        </Field>
                    </div>

                    {/* Row 3 */}
                    <div className="pd-form-row pd-form-row--3">
                        <Field label="Minimum CGPA" req err={errors.minCGPA}>
                            <input type="number" min="0" max="10" step="0.1"
                                className={`pd-input ${errors.minCGPA ? 'pd-input--err' : ''}`}
                                placeholder="7.0"
                                value={form.minCGPA} onChange={set('minCGPA')}
                                onFocus={() => setErrors(v => ({ ...v, minCGPA: '' }))} />
                        </Field>
                        <Field label="Drive Date" req err={errors.driveDate}>
                            <input type="date" className={`pd-input ${errors.driveDate ? 'pd-input--err' : ''}`}
                                value={form.driveDate} onChange={set('driveDate')}
                                onFocus={() => setErrors(v => ({ ...v, driveDate: '' }))} />
                        </Field>
                        <Field label="Registration Deadline" req err={errors.regDeadline}>
                            <input type="date" className={`pd-input ${errors.regDeadline ? 'pd-input--err' : ''}`}
                                value={form.regDeadline} onChange={set('regDeadline')}
                                onFocus={() => setErrors(v => ({ ...v, regDeadline: '' }))} />
                        </Field>
                    </div>

                    {/* Branches */}
                    <Field label="Eligible Branches" req err={errors.branches}>
                        <BranchPicker
                            selected={form.branches}
                            onChange={v => { setForm(f => ({ ...f, branches: v })); setErrors(e => ({ ...e, branches: '' })); }}
                        />
                    </Field>

                    {/* Description */}
                    <Field label="Description">
                        <textarea className="pd-textarea"
                            placeholder="Brief description of the drive, roles, and requirements…"
                            rows={3}
                            value={form.description} onChange={set('description')} />
                    </Field>
                </div>

                <div className="pd-modal-footer">
                    <button className="pd-btn pd-btn--ghost" onClick={onClose}>Cancel</button>
                    <button className="pd-btn pd-btn--primary" onClick={submit}>
                        {isEdit ? 'Save Changes' : 'Create Drive'}
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ─── Participants Modal ─── */
function ParticipantsModal({ drive, onClose }) {
    const pCls = (s) => ({
        Selected: 'pd-p-badge--selected', Shortlisted: 'pd-p-badge--shortlisted',
        Interviewed: 'pd-p-badge--interviewed', Pending: 'pd-p-badge--pending',
    }[s] || '');

    return (
        <div className="pd-modal-bd" onClick={onClose}>
            <div className="pd-modal pd-modal--participants" onClick={e => e.stopPropagation()}>
                <button className="pd-modal-close" onClick={onClose}><RiCloseLine /></button>
                <h2 className="pd-modal-title">Participants — {drive.title}</h2>
                <p className="pd-modal-sub">{drive.registeredStudents} registered students · {drive.company}</p>

                <div className="pd-p-table-wrap">
                    <table className="pd-p-table">
                        <thead>
                            <tr>
                                <th>Candidate</th>
                                <th>Branch</th>
                                <th>CGPA</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_PARTICIPANTS.map((p, i) => (
                                <tr key={i}>
                                    <td>
                                        <div className="pd-p-name-row">
                                            <div className="pd-p-avatar">{initials(p.name)}</div>
                                            {p.name}
                                        </div>
                                    </td>
                                    <td>{p.branch}</td>
                                    <td><strong>{p.cgpa}</strong></td>
                                    <td><span className={`pd-p-badge ${pCls(p.status)}`}>{p.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="pd-modal-footer" style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                    <button className="pd-btn pd-btn--ghost" onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
}

/* ─── Drive Card ─── */
function DriveCard({ drive, onEdit, onDelete, onViewParticipants }) {
    const status = calcStatus(drive.driveDate);
    const statusCls = { Upcoming: 'pd-status--upcoming', Ongoing: 'pd-status--ongoing', Completed: 'pd-status--completed' }[status];
    const typeCls = { 'On-Campus': 'pd-type--campus', 'Off-Campus': 'pd-type--offcampus', 'Virtual': 'pd-type--virtual' }[drive.driveType];

    return (
        <div className={`pd-card pd-card--${status.toLowerCase()}`}>
            <div className="pd-card-top">
                <div className="pd-card-company-row">
                    <div className="pd-card-avatar">{initials(drive.company)}</div>
                    <div>
                        <p className="pd-card-company">{drive.company}</p>
                        <p className="pd-card-role">{drive.jobRole}</p>
                    </div>
                </div>
                <div className="pd-card-badges">
                    <span className={`pd-status ${statusCls}`}>{status}</span>
                    <span className={`pd-type-tag ${typeCls}`}>{drive.driveType}</span>
                </div>
            </div>

            <h3 className="pd-card-title">{drive.title}</h3>

            <div className="pd-card-meta">
                <span className="pd-meta-item">
                    <RiCalendarLine /> Drive: {fmtDate(drive.driveDate)}
                </span>
                <span className="pd-meta-item">
                    <RiTimeLine /> Deadline: {fmtDate(drive.regDeadline)}
                </span>
            </div>

            <div className="pd-card-branches">
                {drive.branches.map(b => <span key={b} className="pd-branch-tag">{b}</span>)}
            </div>

            <div className="pd-card-footer">
                <div className="pd-card-stats">
                    <span className="pd-card-stat">
                        <RiGroupLine /> {drive.registeredStudents} registered
                    </span>
                    <span className="pd-card-stat">
                        Min CGPA: <strong>{drive.minCGPA}</strong>
                    </span>
                </div>
                <div className="pd-card-actions">
                    <button className="pd-act-btn pd-act-view" onClick={() => onViewParticipants(drive)} title="View Participants"><RiEyeLine /></button>
                    <button className="pd-act-btn pd-act-edit" onClick={() => onEdit(drive)} title="Edit Drive"><RiEditLine /></button>
                    <button className="pd-act-btn pd-act-delete" onClick={() => onDelete(drive.id)} title="Delete Drive"><RiDeleteBinLine /></button>
                </div>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
let nextId = SEED_DRIVES.length + 1;

export default function PlacementDrives() {
    const [drives, setDrives] = useState(SEED_DRIVES);
    const [showForm, setShowForm] = useState(false);
    const [editDrive, setEditDrive] = useState(null);
    const [viewDrive, setViewDrive] = useState(null);
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterSts] = useState('All');
    const [filterType, setFilterType] = useState('All');

    /* Counts */
    const counts = useMemo(() => ({
        Upcoming: drives.filter(d => calcStatus(d.driveDate) === 'Upcoming').length,
        Ongoing: drives.filter(d => calcStatus(d.driveDate) === 'Ongoing').length,
        Completed: drives.filter(d => calcStatus(d.driveDate) === 'Completed').length,
    }), [drives]);

    /* Filtered */
    const displayed = useMemo(() => {
        let list = drives;
        if (search) list = list.filter(d => d.title.toLowerCase().includes(search.toLowerCase()) || d.company.toLowerCase().includes(search.toLowerCase()));
        if (filterStatus !== 'All') list = list.filter(d => calcStatus(d.driveDate) === filterStatus);
        if (filterType !== 'All') list = list.filter(d => d.driveType === filterType);
        return list.sort((a, b) => a.driveDate.localeCompare(b.driveDate));
    }, [drives, search, filterStatus, filterType]);

    const saveDrive = (form) => {
        if (form.id) {
            setDrives(p => p.map(d => d.id === form.id ? { ...d, ...form } : d));
        } else {
            setDrives(p => [...p, { ...form, id: nextId++, registeredStudents: 0 }]);
        }
        setShowForm(false);
        setEditDrive(null);
    };

    const deleteDrive = (id) => {
        if (window.confirm('Delete this placement drive?')) {
            setDrives(p => p.filter(d => d.id !== id));
        }
    };

    const openEdit = (drive) => { setEditDrive(drive); setShowForm(true); };

    return (
        <DashboardLayout>
            <div className="pd-page">

                {/* ── Header ── */}
                <div className="pd-page-hdr">
                    <div>
                        <h1 className="pd-page-title">Placement Drives</h1>
                        <p className="pd-page-sub">Manage and schedule campus placement drives</p>
                    </div>
                    <button className="pd-create-btn" onClick={() => { setEditDrive(null); setShowForm(true); }}>
                        <RiAddLine /> Create Drive
                    </button>
                </div>

                {/* ── Stat chips ── */}
                <div className="pd-stat-chips">
                    {[
                        { label: 'Upcoming', val: counts.Upcoming, cls: 'pd-chip--upcoming' },
                        { label: 'Ongoing', val: counts.Ongoing, cls: 'pd-chip--ongoing' },
                        { label: 'Completed', val: counts.Completed, cls: 'pd-chip--completed' },
                        { label: 'Total', val: drives.length, cls: 'pd-chip--total' },
                    ].map(c => (
                        <button
                            key={c.label}
                            className={`pd-chip ${c.cls} ${filterStatus === c.label ? 'pd-chip--active' : ''}`}
                            onClick={() => setFilterSts(f => f === c.label ? 'All' : c.label)}
                        >
                            <span className="pd-chip-val">{c.val}</span>
                            <span className="pd-chip-lbl">{c.label}</span>
                        </button>
                    ))}
                </div>

                {/* ── Toolbar ── */}
                <div className="pd-toolbar">
                    <div className="pd-search-wrap">
                        <RiSearchLine className="pd-search-icon" />
                        <input
                            className="pd-search"
                            placeholder="Search by drive title or company…"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                        {search && <button className="pd-search-clear" onClick={() => setSearch('')}><RiCloseLine /></button>}
                    </div>
                    <div className="pd-toolbar-right">
                        <select className="pd-filter-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
                            <option value="All">All Types</option>
                            {DRIVE_TYPES.map(t => <option key={t}>{t}</option>)}
                        </select>
                        {(filterStatus !== 'All' || filterType !== 'All' || search) && (
                            <button className="pd-clear-btn" onClick={() => { setFilterSts('All'); setFilterType('All'); setSearch(''); }}>
                                <RiCloseLine /> Clear
                            </button>
                        )}
                    </div>
                </div>

                <p className="pd-count">Showing <strong>{displayed.length}</strong> of {drives.length} drives</p>

                {/* ── Drive Cards Grid ── */}
                {displayed.length === 0 ? (
                    <div className="pd-empty">
                        <RiCalendarLine className="pd-empty-icon" />
                        <p className="pd-empty-title">No drives found</p>
                        <p className="pd-empty-sub">Try different filters or create a new placement drive.</p>
                        <button className="pd-btn pd-btn--primary" onClick={() => setShowForm(true)}>
                            <RiAddLine /> Create Drive
                        </button>
                    </div>
                ) : (
                    <div className="pd-grid">
                        {displayed.map(d => (
                            <DriveCard
                                key={d.id} drive={d}
                                onEdit={openEdit}
                                onDelete={deleteDrive}
                                onViewParticipants={setViewDrive}
                            />
                        ))}
                    </div>
                )}

                {/* ── Form Modal ── */}
                {showForm && (
                    <DriveFormModal
                        initial={editDrive}
                        onSave={saveDrive}
                        onClose={() => { setShowForm(false); setEditDrive(null); }}
                    />
                )}

                {/* ── Participants Modal ── */}
                {viewDrive && (
                    <ParticipantsModal
                        drive={viewDrive}
                        onClose={() => setViewDrive(null)}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
