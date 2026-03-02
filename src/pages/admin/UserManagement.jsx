import React, { useState, useMemo } from 'react';
import {
    RiSearchLine, RiCloseLine, RiFilterLine,
    RiEyeLine, RiDeleteBinLine, RiShieldUserLine,
    RiUserLine, RiCalendarLine, RiTimeLine,
    RiCheckboxCircleLine, RiProhibitedLine,
    RiSortAsc, RiSortDesc, RiArrowUpDownLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './UserManagement.css';

/* ═══════════════════════════════════════════
   MOCK DATA (22 users)
═══════════════════════════════════════════ */
const SEED = [
    { id: 1, name: 'Arjun Sharma', email: 'arjun.sharma@student.edu', role: 'Student', status: 'Active', regDate: '2025-08-01', lastLogin: '2026-02-28', branch: 'Computer Science', cgpa: 9.1 },
    { id: 2, name: 'Sneha Iyer', email: 'sneha.iyer@student.edu', role: 'Student', status: 'Active', regDate: '2025-08-02', lastLogin: '2026-03-01', branch: 'Information Technology', cgpa: 9.4 },
    { id: 3, name: 'Meera Krishnan', email: 'meera.k@student.edu', role: 'Student', status: 'Suspended', regDate: '2025-08-03', lastLogin: '2026-01-10', branch: 'Data Science', cgpa: 9.2 },
    { id: 4, name: 'Rahul Bose', email: 'rahul.bose@student.edu', role: 'Student', status: 'Active', regDate: '2025-08-10', lastLogin: '2026-02-20', branch: 'Computer Science', cgpa: 8.5 },
    { id: 5, name: 'Vikram Singh', email: 'vikram.s@student.edu', role: 'Student', status: 'Active', regDate: '2025-08-15', lastLogin: '2026-02-25', branch: 'Computer Science', cgpa: 8.8 },
    { id: 6, name: 'Priya Menon', email: 'priya.menon@student.edu', role: 'Student', status: 'Active', regDate: '2025-09-01', lastLogin: '2026-02-28', branch: 'Electronics', cgpa: 8.3 },
    { id: 7, name: 'Rajesh Mehta', email: 'rajesh.mehta@technova.in', role: 'Recruiter', status: 'Active', regDate: '2025-09-10', lastLogin: '2026-02-27', company: 'TechNova Solutions' },
    { id: 8, name: 'Priya Sharma', email: 'priya@fincore.com', role: 'Recruiter', status: 'Active', regDate: '2025-10-05', lastLogin: '2026-03-01', company: 'FinCore Analytics' },
    { id: 9, name: 'Amit Bose', email: 'amit.bose@cloudedge.io', role: 'Recruiter', status: 'Suspended', regDate: '2025-10-20', lastLogin: '2026-01-15', company: 'CloudEdge Systems' },
    { id: 10, name: 'Ananya Gupta', email: 'ananya@retailspark.in', role: 'Recruiter', status: 'Active', regDate: '2025-11-01', lastLogin: '2026-02-26', company: 'RetailSpark' },
    { id: 11, name: 'Vikram Rao', email: 'vikram@cybershield.io', role: 'Recruiter', status: 'Active', regDate: '2025-11-08', lastLogin: '2026-02-22', company: 'CyberShield Labs' },
    { id: 12, name: 'Neha Patel', email: 'neha.patel@edutechworld.in', role: 'Recruiter', status: 'Suspended', regDate: '2025-12-01', lastLogin: '2025-12-28', company: 'EduTech World' },
    { id: 13, name: 'Morgan Coordinator', email: 'coordinator@example.com', role: 'Coordinator', status: 'Active', regDate: '2025-07-01', lastLogin: '2026-03-01' },
    { id: 14, name: 'Alex Coordinator', email: 'alex.coord@college.edu', role: 'Coordinator', status: 'Active', regDate: '2025-07-05', lastLogin: '2026-02-28' },
    { id: 15, name: 'Sam Coordinator', email: 'sam.c@placement.edu', role: 'Coordinator', status: 'Suspended', regDate: '2025-07-10', lastLogin: '2026-01-20' },
    { id: 16, name: 'Super Admin', email: 'admin@system.edu', role: 'Admin', status: 'Active', regDate: '2025-06-01', lastLogin: '2026-03-01' },
    { id: 17, name: 'Karan Mehta', email: 'karan.mehta@student.edu', role: 'Student', status: 'Active', regDate: '2025-08-20', lastLogin: '2026-02-15', branch: 'Information Technology', cgpa: 8.0 },
    { id: 18, name: 'Anjali Patel', email: 'anjali.patel@student.edu', role: 'Student', status: 'Active', regDate: '2025-09-05', lastLogin: '2026-02-27', branch: 'Computer Science', cgpa: 8.7 },
    { id: 19, name: 'Rohan Das', email: 'rohan.das@student.edu', role: 'Student', status: 'Suspended', regDate: '2025-09-12', lastLogin: '2025-12-10', branch: 'Data Science', cgpa: 8.9 },
    { id: 20, name: 'Divya Nair', email: 'divya.nair@student.edu', role: 'Student', status: 'Active', regDate: '2025-09-20', lastLogin: '2026-02-25', branch: 'Computer Science', cgpa: 9.0 },
    { id: 21, name: 'Aisha Khan', email: 'aisha.khan@student.edu', role: 'Student', status: 'Active', regDate: '2025-10-01', lastLogin: '2026-02-24', branch: 'Data Science', cgpa: 9.3 },
    { id: 22, name: 'Suresh Kumar', email: 'suresh.kumar@student.edu', role: 'Student', status: 'Active', regDate: '2025-10-10', lastLogin: '2026-02-20', branch: 'Information Technology', cgpa: 8.1 },
];

const ALL_ROLES = ['All', 'Student', 'Recruiter', 'Coordinator', 'Admin'];
const ALL_STATUSES = ['All', 'Active', 'Suspended'];
const SORT_OPTIONS = [
    { label: 'Reg Date (Newest)', key: 'regDate', dir: 'desc' },
    { label: 'Reg Date (Oldest)', key: 'regDate', dir: 'asc' },
    { label: 'Name (A–Z)', key: 'name', dir: 'asc' },
    { label: 'Name (Z–A)', key: 'name', dir: 'desc' },
    { label: 'Last Login', key: 'lastLogin', dir: 'desc' },
];

function fmtDate(d) {
    if (!d) return '—';
    const [y, m, dy] = d.split('-').map(Number);
    return new Date(y, m - 1, dy).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}
function initials(name) { return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase(); }

const ROLE_CLS = {
    Student: 'um-role--student', Recruiter: 'um-role--recruiter',
    Coordinator: 'um-role--coord', Admin: 'um-role--admin',
};
const ROLE_AVATAR_CLS = {
    Student: 'um-av--student', Recruiter: 'um-av--recruiter',
    Coordinator: 'um-av--coord', Admin: 'um-av--admin',
};

/* ─── View Details Modal ─── */
function UserDetailModal({ user, onClose, onToggleStatus, onChangeRole }) {
    return (
        <div className="um-modal-bd" onClick={onClose}>
            <div className="um-modal" onClick={e => e.stopPropagation()}>
                <button className="um-modal-close" onClick={onClose}><RiCloseLine /></button>

                <div className="um-detail-top">
                    <div className={`um-detail-avatar ${ROLE_AVATAR_CLS[user.role]}`}>{initials(user.name)}</div>
                    <div>
                        <h2 className="um-detail-name">{user.name}</h2>
                        <p className="um-detail-email">{user.email}</p>
                        <div className="um-detail-badges">
                            <span className={`um-role ${ROLE_CLS[user.role]}`}>{user.role}</span>
                            <span className={`um-status ${user.status === 'Active' ? 'um-status--active' : 'um-status--suspended'}`}>
                                {user.status}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="um-detail-grid">
                    {[
                        { label: 'User ID', value: `#U${String(user.id).padStart(4, '0')}` },
                        { label: 'Registered', value: fmtDate(user.regDate) },
                        { label: 'Last Login', value: fmtDate(user.lastLogin) },
                        ...(user.branch ? [{ label: 'Branch', value: user.branch }] : []),
                        ...(user.cgpa ? [{ label: 'CGPA', value: user.cgpa }] : []),
                        ...(user.company ? [{ label: 'Company', value: user.company }] : []),
                    ].map(f => (
                        <div key={f.label} className="um-detail-field">
                            <p className="um-detail-lbl">{f.label}</p>
                            <p className="um-detail-val">{f.value}</p>
                        </div>
                    ))}
                </div>

                <div className="um-detail-actions">
                    <div className="um-detail-role-wrap">
                        <label className="um-detail-lbl">Change Role</label>
                        <select className="um-detail-select" value={user.role} onChange={e => onChangeRole(user.id, e.target.value)}>
                            {['Student', 'Recruiter', 'Coordinator', 'Admin'].map(r => <option key={r}>{r}</option>)}
                        </select>
                    </div>
                    <button
                        className={`um-btn ${user.status === 'Active' ? 'um-btn--warn' : 'um-btn--success'}`}
                        onClick={() => onToggleStatus(user.id)}
                    >
                        {user.status === 'Active' ? <><RiProhibitedLine /> Suspend</> : <><RiCheckboxCircleLine /> Activate</>}
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function UserManagement() {
    const [users, setUsers] = useState(SEED);
    const [search, setSearch] = useState('');
    const [fRole, setFRole] = useState('All');
    const [fStatus, setFStatus] = useState('All');
    const [sortIdx, setSortIdx] = useState(0);
    const [viewUser, setViewUser] = useState(null);
    const [filterOpen, setFO] = useState(false);

    const sort = SORT_OPTIONS[sortIdx];

    /* Counts */
    const counts = useMemo(() => ({
        Student: users.filter(u => u.role === 'Student').length,
        Recruiter: users.filter(u => u.role === 'Recruiter').length,
        Coordinator: users.filter(u => u.role === 'Coordinator').length,
        Admin: users.filter(u => u.role === 'Admin').length,
        Active: users.filter(u => u.status === 'Active').length,
        Suspended: users.filter(u => u.status === 'Suspended').length,
    }), [users]);

    /* Filtered + sorted */
    const displayed = useMemo(() => {
        let list = users;
        if (search) list = list.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
        if (fRole !== 'All') list = list.filter(u => u.role === fRole);
        if (fStatus !== 'All') list = list.filter(u => u.status === fStatus);
        return [...list].sort((a, b) => {
            const va = a[sort.key], vb = b[sort.key];
            const c = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb));
            return sort.dir === 'asc' ? c : -c;
        });
    }, [users, search, fRole, fStatus, sort]);

    const toggleStatus = id => setUsers(p => p.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u));
    const changeRole = (id, role) => setUsers(p => p.map(u => u.id === id ? { ...u, role } : u));
    const deleteUser = id => { if (window.confirm('Delete this user permanently?')) setUsers(p => p.filter(u => u.id !== id)); };

    /* Update viewUser if state changes */
    const liveViewUser = viewUser ? users.find(u => u.id === viewUser.id) || null : null;

    const activeFilters = [fRole !== 'All', fStatus !== 'All'].filter(Boolean).length;
    const resetFilters = () => { setFRole('All'); setFStatus('All'); };

    return (
        <DashboardLayout>
            <div className="um-page">

                {/* ── Header ── */}
                <div className="um-page-hdr">
                    <div>
                        <h1 className="um-page-title">User Management</h1>
                        <p className="um-page-sub">Manage platform users, roles and access control</p>
                    </div>
                </div>

                {/* ── Stat chips (role breakdown) ── */}
                <div className="um-stat-row">
                    {[
                        { label: 'Students', val: counts.Student, cls: 'um-chip--student', filter: 'Student' },
                        { label: 'Recruiters', val: counts.Recruiter, cls: 'um-chip--recruiter', filter: 'Recruiter' },
                        { label: 'Coordinators', val: counts.Coordinator, cls: 'um-chip--coord', filter: 'Coordinator' },
                        { label: 'Admins', val: counts.Admin, cls: 'um-chip--admin', filter: 'Admin' },
                        { label: 'Active', val: counts.Active, cls: 'um-chip--active', statusFilter: 'Active' },
                        { label: 'Suspended', val: counts.Suspended, cls: 'um-chip--suspended', statusFilter: 'Suspended' },
                    ].map(c => (
                        <button
                            key={c.label}
                            className={`um-chip ${c.cls} ${(fRole === c.filter || fStatus === c.statusFilter) ? 'um-chip--on' : ''}`}
                            onClick={() => {
                                if (c.filter) setFRole(f => f === c.filter ? 'All' : c.filter);
                                if (c.statusFilter) setFStatus(f => f === c.statusFilter ? 'All' : c.statusFilter);
                            }}
                        >
                            <span className="um-chip-val">{c.val}</span>
                            <span className="um-chip-lbl">{c.label}</span>
                        </button>
                    ))}
                </div>

                {/* ── Toolbar ── */}
                <div className="um-toolbar">
                    <div className="um-search-wrap">
                        <RiSearchLine className="um-search-icon" />
                        <input className="um-search" placeholder="Search by name or email…"
                            value={search} onChange={e => setSearch(e.target.value)} />
                        {search && <button className="um-search-clear" onClick={() => setSearch('')}><RiCloseLine /></button>}
                    </div>
                    <div className="um-toolbar-right">
                        <select className="um-sort-sel" value={sortIdx} onChange={e => setSortIdx(+e.target.value)}>
                            {SORT_OPTIONS.map((o, i) => <option key={i} value={i}>{o.label}</option>)}
                        </select>
                        <button className={`um-filter-btn ${activeFilters ? 'um-filter-btn--on' : ''}`} onClick={() => setFO(v => !v)}>
                            <RiFilterLine /> Filters
                            {activeFilters > 0 && <span className="um-filter-count">{activeFilters}</span>}
                        </button>
                    </div>
                </div>

                {/* ── Quick Filter Panel ── */}
                {filterOpen && (
                    <div className="um-filter-panel">
                        <div className="um-filter-group">
                            <label className="um-fl">Role</label>
                            <div className="um-filter-pills">
                                {ALL_ROLES.map(r => (
                                    <button key={r} className={`um-pill ${fRole === r ? 'um-pill--on' : ''}`} onClick={() => setFRole(r)}>{r}</button>
                                ))}
                            </div>
                        </div>
                        <div className="um-filter-group">
                            <label className="um-fl">Status</label>
                            <div className="um-filter-pills">
                                {ALL_STATUSES.map(s => (
                                    <button key={s} className={`um-pill ${fStatus === s ? 'um-pill--on' : ''}`} onClick={() => setFStatus(s)}>{s}</button>
                                ))}
                            </div>
                        </div>
                        {activeFilters > 0 && (
                            <button className="um-clear-btn" onClick={resetFilters}><RiCloseLine /> Clear</button>
                        )}
                    </div>
                )}

                <p className="um-count">Showing <strong>{displayed.length}</strong> of {users.length} users</p>

                {/* ── Table ── */}
                <div className="um-table-wrap">
                    <table className="um-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>User</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Registered</th>
                                <th>Last Login</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {displayed.length === 0 ? (
                                <tr><td colSpan={8} className="um-empty-row">No users match your search or filters.</td></tr>
                            ) : displayed.map((u, i) => (
                                <tr key={u.id} className={`um-tr ${u.status === 'Suspended' ? 'um-tr--suspended' : ''}`}>
                                    <td className="um-td-num">{i + 1}</td>

                                    {/* User cell */}
                                    <td>
                                        <div className="um-user-cell">
                                            <div className={`um-avatar ${ROLE_AVATAR_CLS[u.role]}`}>{initials(u.name)}</div>
                                            <div>
                                                <p className="um-user-name">{u.name}</p>
                                                {u.branch && <p className="um-user-sub">{u.branch}</p>}
                                                {u.company && <p className="um-user-sub">{u.company}</p>}
                                            </div>
                                        </div>
                                    </td>

                                    {/* Email */}
                                    <td className="um-td-email">{u.email}</td>

                                    {/* Role dropdown */}
                                    <td>
                                        <select
                                            className={`um-role-sel ${ROLE_CLS[u.role]}`}
                                            value={u.role}
                                            onChange={e => changeRole(u.id, e.target.value)}
                                        >
                                            {['Student', 'Recruiter', 'Coordinator', 'Admin'].map(r => <option key={r}>{r}</option>)}
                                        </select>
                                    </td>

                                    {/* Status toggle */}
                                    <td>
                                        <button
                                            className={`um-status-btn ${u.status === 'Active' ? 'um-status-btn--active' : 'um-status-btn--suspended'}`}
                                            onClick={() => toggleStatus(u.id)}
                                            title={`Click to ${u.status === 'Active' ? 'suspend' : 'activate'}`}
                                        >
                                            {u.status === 'Active'
                                                ? <><RiCheckboxCircleLine /> Active</>
                                                : <><RiProhibitedLine /> Suspended</>
                                            }
                                        </button>
                                    </td>

                                    {/* Dates */}
                                    <td className="um-td-date"><RiCalendarLine className="um-cal" />{fmtDate(u.regDate)}</td>
                                    <td className="um-td-date"><RiTimeLine className="um-cal" />{fmtDate(u.lastLogin)}</td>

                                    {/* Actions */}
                                    <td>
                                        <div className="um-actions">
                                            <button className="um-act-btn um-act-view" onClick={() => setViewUser(u)} title="View Details"><RiEyeLine /></button>
                                            <button className="um-act-btn um-act-delete" onClick={() => deleteUser(u.id)} title="Delete User"><RiDeleteBinLine /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* ── Mobile Cards ── */}
                <div className="um-cards">
                    {displayed.map(u => (
                        <div key={u.id} className={`um-card ${u.status === 'Suspended' ? 'um-card--suspended' : ''}`}>
                            <div className="um-card-hdr">
                                <div className="um-user-cell">
                                    <div className={`um-avatar ${ROLE_AVATAR_CLS[u.role]}`}>{initials(u.name)}</div>
                                    <div>
                                        <p className="um-user-name">{u.name}</p>
                                        <p className="um-td-email">{u.email}</p>
                                    </div>
                                </div>
                                <div className="um-card-badges">
                                    <span className={`um-role ${ROLE_CLS[u.role]}`}>{u.role}</span>
                                    <span className={`um-status ${u.status === 'Active' ? 'um-status--active' : 'um-status--suspended'}`}>{u.status}</span>
                                </div>
                            </div>
                            <div className="um-card-meta">
                                <span><RiCalendarLine /> {fmtDate(u.regDate)}</span>
                                <span><RiTimeLine /> Last seen {fmtDate(u.lastLogin)}</span>
                            </div>
                            <div className="um-card-actions">
                                <button className="um-btn um-btn--ghost um-btn--sm" onClick={() => setViewUser(u)}><RiEyeLine /> View</button>
                                <button className={`um-btn um-btn--sm ${u.status === 'Active' ? 'um-btn--warn' : 'um-btn--success'}`} onClick={() => toggleStatus(u.id)}>
                                    {u.status === 'Active' ? 'Suspend' : 'Activate'}
                                </button>
                                <button className="um-btn um-btn--danger um-btn--sm" onClick={() => deleteUser(u.id)}><RiDeleteBinLine /></button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── View Modal ── */}
                {liveViewUser && (
                    <UserDetailModal
                        user={liveViewUser}
                        onClose={() => setViewUser(null)}
                        onToggleStatus={id => { toggleStatus(id); }}
                        onChangeRole={(id, role) => { changeRole(id, role); }}
                    />
                )}
            </div>
        </DashboardLayout>
    );
}
