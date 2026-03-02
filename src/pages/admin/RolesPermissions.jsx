import React, { useState, useCallback } from 'react';
import {
    RiShieldCheckLine, RiGraduationCapLine, RiBriefcaseLine,
    RiUserSettingsLine, RiAdminLine, RiSaveLine, RiRefreshLine,
    RiCheckboxCircleLine, RiLockLine,
    RiInformationLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './RolesPermissions.css';

/* ═══════════════════════════════════════════
   PERMISSION DEFINITIONS
═══════════════════════════════════════════ */
const PERMISSION_GROUPS = {
    Student: [
        {
            category: 'Profile & Resume',
            permissions: [
                { id: 'student.profile.view', label: 'View own profile', desc: 'Access personal dashboard and profile page' },
                { id: 'student.profile.edit', label: 'Edit profile', desc: 'Update personal information and settings' },
                { id: 'student.resume.upload', label: 'Upload resume', desc: 'Upload and manage resume documents' },
                { id: 'student.resume.delete', label: 'Delete resume', desc: 'Remove uploaded resume files' },
            ],
        },
        {
            category: 'Jobs & Applications',
            permissions: [
                { id: 'student.jobs.view', label: 'Browse job listings', desc: 'View available job and internship postings' },
                { id: 'student.jobs.apply', label: 'Apply for jobs', desc: 'Submit job applications to companies' },
                { id: 'student.apps.view', label: 'View applications', desc: 'Track status of submitted applications' },
                { id: 'student.apps.withdraw', label: 'Withdraw applications', desc: 'Retract submitted applications' },
            ],
        },
        {
            category: 'Learning & Tests',
            permissions: [
                { id: 'student.aptitude.view', label: 'Access aptitude tests', desc: 'Take practice aptitude quizzes and tests' },
                { id: 'student.results.view', label: 'View placement results', desc: 'See final placement drives results' },
                { id: 'student.notifs.view', label: 'Receive notifications', desc: 'Get alerts for drive openings and updates' },
            ],
        },
    ],
    Recruiter: [
        {
            category: 'Job Management',
            permissions: [
                { id: 'recruiter.jobs.post', label: 'Post job listings', desc: 'Create and publish new job postings' },
                { id: 'recruiter.jobs.edit', label: 'Edit job listings', desc: 'Modify existing job/internship postings' },
                { id: 'recruiter.jobs.delete', label: 'Delete job listings', desc: 'Remove published job postings' },
            ],
        },
        {
            category: 'Candidate Management',
            permissions: [
                { id: 'recruiter.cands.view', label: 'View candidate profiles', desc: 'Browse and search student profiles' },
                { id: 'recruiter.cands.short', label: 'Shortlist candidates', desc: 'Add candidates to shortlist pool' },
                { id: 'recruiter.resume.dl', label: 'Download resumes', desc: 'Download student resume documents' },
                { id: 'recruiter.interview.sch', label: 'Schedule interviews', desc: 'Arrange interview dates and times' },
            ],
        },
        {
            category: 'Company & Analytics',
            permissions: [
                { id: 'recruiter.company.edit', label: 'Edit company profile', desc: 'Update company information and logo' },
                { id: 'recruiter.stats.view', label: 'View recruiter analytics', desc: 'Access dashboard charts and metrics' },
                { id: 'recruiter.notifs.send', label: 'Send notifications', desc: 'Notify shortlisted/selected students' },
            ],
        },
    ],
    Coordinator: [
        {
            category: 'Drive Management',
            permissions: [
                { id: 'coord.drives.create', label: 'Create placement drives', desc: 'Set up new on/off-campus drives' },
                { id: 'coord.drives.edit', label: 'Edit placement drives', desc: 'Modify scheduled drive details' },
                { id: 'coord.drives.delete', label: 'Delete placement drives', desc: 'Cancel or remove existing drives' },
                { id: 'coord.recruiters.approve', label: 'Approve recruiter registrations', desc: 'Authorize new recruiter accounts' },
            ],
        },
        {
            category: 'Monitoring & Reports',
            permissions: [
                { id: 'coord.apps.monitor', label: 'Monitor all applications', desc: 'View cross-drive application data' },
                { id: 'coord.intern.manage', label: 'Manage internships', desc: 'Track and update internship records' },
                { id: 'coord.reports.view', label: 'View placement reports', desc: 'Access analytics and KPI dashboards' },
                { id: 'coord.reports.export', label: 'Export reports', desc: 'Download CSV/PDF placement reports' },
            ],
        },
        {
            category: 'Communication & Admin',
            permissions: [
                { id: 'coord.notifs.send', label: 'Send bulk notifications', desc: 'Broadcast to students and recruiters' },
                { id: 'coord.students.view', label: 'View student profiles', desc: 'Access all student data and resumes' },
            ],
        },
    ],
    Admin: [
        {
            category: 'User Administration',
            permissions: [
                { id: 'admin.users.view', label: 'View all users', desc: 'Browse every registered account' },
                { id: 'admin.users.edit', label: 'Edit user details', desc: 'Update names, emails, and metadata' },
                { id: 'admin.users.delete', label: 'Delete users', desc: 'Permanently remove user accounts' },
                { id: 'admin.roles.assign', label: 'Assign / change roles', desc: 'Upgrade or downgrade user roles' },
            ],
        },
        {
            category: 'Access Control',
            permissions: [
                { id: 'admin.perms.configure', label: 'Configure permissions', desc: 'Toggle RBAC settings for all roles' },
                { id: 'admin.users.suspend', label: 'Suspend / activate users', desc: 'Block or restore user access' },
                { id: 'admin.audit.view', label: 'View audit trail', desc: 'Read all permission change logs' },
            ],
        },
        {
            category: 'Platform & Data',
            permissions: [
                { id: 'admin.settings.edit', label: 'Edit platform settings', desc: 'Configure global app configuration' },
                { id: 'admin.data.export', label: 'Data export & backup', desc: 'Run full data exports and backups' },
                { id: 'admin.analytics.all', label: 'Access all analytics', desc: 'View metrics across all dashboards' },
                { id: 'admin.notifs.system', label: 'Send system notifications', desc: 'Broadcast platform-wide alerts' },
            ],
        },
    ],
};

/* Build default flat permission map per role */
function buildDefaults() {
    const defaults = {};
    for (const [role, groups] of Object.entries(PERMISSION_GROUPS)) {
        defaults[role] = {};
        groups.forEach(g => g.permissions.forEach(p => {
            // Admins and Coordinators have most things on by default; others selective
            if (role === 'Admin') defaults[role][p.id] = true;
            else if (role === 'Coordinator') defaults[role][p.id] = !['coord.drives.delete'].includes(p.id);
            else if (role === 'Recruiter') defaults[role][p.id] = !['recruiter.jobs.delete', 'recruiter.notifs.send'].includes(p.id);
            else /* Student */               defaults[role][p.id] = !['student.apps.withdraw', 'student.resume.delete'].includes(p.id);
        }));
    }
    return defaults;
}
const DEFAULTS = buildDefaults();

const ROLE_META = {
    Student: { icon: RiGraduationCapLine, color: '#3B82F6', bg: '#DBEAFE', desc: 'Registered students on the placement portal' },
    Recruiter: { icon: RiBriefcaseLine, color: '#7C3AED', bg: '#EDE9FE', desc: 'Company recruiters managing hiring drives' },
    Coordinator: { icon: RiUserSettingsLine, color: '#0891B2', bg: '#CFFAFE', desc: 'Placement coordinators administering drives' },
    Admin: { icon: RiAdminLine, color: '#F43F5E', bg: '#FFE4E6', desc: 'Platform administrators with full access' },
};

/* ─── Toast ─── */
function Toast({ msg, onDone }) {
    React.useEffect(() => { const t = setTimeout(onDone, 2800); return () => clearTimeout(t); }, []);
    return <div className="rbac-toast"><RiCheckboxCircleLine />{msg}</div>;
}

/* ─── Toggle Switch ─── */
function Toggle({ checked, onChange, disabled }) {
    return (
        <label className={`rbac-toggle ${disabled ? 'rbac-toggle--disabled' : ''}`}>
            <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} />
            <span className="rbac-toggle-track"><span className="rbac-toggle-thumb" /></span>
        </label>
    );
}

/* ─── Role Card ─── */
function RoleCard({ role, perms, saved, onChange, onSave, onReset }) {
    const meta = ROLE_META[role];
    const Icon = meta.icon;
    const groups = PERMISSION_GROUPS[role];
    const isDirty = JSON.stringify(perms) !== JSON.stringify(saved);
    const total = Object.keys(perms).length;
    const enabled = Object.values(perms).filter(Boolean).length;
    const isAdmin = role === 'Admin';

    const toggleAll = (groupPerms, val) => {
        if (isAdmin) return;
        groupPerms.forEach(p => onChange(role, p.id, val));
    };

    return (
        <div className={`rbac-card ${isDirty ? 'rbac-card--dirty' : ''}`} style={{ '--role-color': meta.color, '--role-bg': meta.bg }}>

            {/* Card header */}
            <div className="rbac-card-hdr">
                <div className="rbac-card-hdr-left">
                    <div className="rbac-role-icon"><Icon /></div>
                    <div>
                        <h3 className="rbac-role-name">{role}</h3>
                        <p className="rbac-role-desc">{meta.desc}</p>
                    </div>
                </div>
                <div className="rbac-card-hdr-right">
                    <div className="rbac-perm-counter">
                        <span className="rbac-counter-val">{enabled}</span>
                        <span className="rbac-counter-sep">/</span>
                        <span className="rbac-counter-tot">{total}</span>
                        <span className="rbac-counter-lbl">Permissions</span>
                    </div>
                    {isDirty && <span className="rbac-dirty-badge">Unsaved</span>}
                </div>
            </div>

            {/* Permission groups */}
            <div className="rbac-groups">
                {groups.map(g => {
                    const gEnabled = g.permissions.filter(p => perms[p.id]).length;
                    const gAll = g.permissions.length;
                    return (
                        <div key={g.category} className="rbac-group">
                            <div className="rbac-group-hdr">
                                <span className="rbac-group-name">{g.category}</span>
                                {!isAdmin && (
                                    <div className="rbac-group-bulk">
                                        <button className="rbac-bulk-btn" onClick={() => toggleAll(g.permissions, true)} title="Enable all">All on</button>
                                        <button className="rbac-bulk-btn" onClick={() => toggleAll(g.permissions, false)} title="Disable all">All off</button>
                                    </div>
                                )}
                                <span className="rbac-group-count">{gEnabled}/{gAll}</span>
                            </div>
                            <div className="rbac-perm-list">
                                {g.permissions.map(p => (
                                    <div key={p.id} className={`rbac-perm-row ${perms[p.id] ? 'rbac-perm-row--on' : ''}`}>
                                        <div className="rbac-perm-info">
                                            <span className="rbac-perm-label">{p.label}</span>
                                            <span className="rbac-perm-desc">{p.desc}</span>
                                        </div>
                                        <Toggle
                                            checked={perms[p.id]}
                                            onChange={e => onChange(role, p.id, e.target.checked)}
                                            disabled={isAdmin}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Card footer */}
            <div className="rbac-card-footer">
                {isAdmin
                    ? <p className="rbac-admin-note"><RiLockLine /> Admin permissions are locked and always enabled</p>
                    : (
                        <>
                            <button className="rbac-btn rbac-btn--ghost" onClick={() => onReset(role)} disabled={!isDirty}>
                                <RiRefreshLine /> Reset
                            </button>
                            <button className="rbac-btn rbac-btn--save" onClick={() => onSave(role)} disabled={!isDirty}>
                                <RiSaveLine /> Save Changes
                            </button>
                        </>
                    )
                }
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function RolesPermissions() {
    // working copies (editable)
    const [perms, setPerms] = useState(() => JSON.parse(JSON.stringify(DEFAULTS)));
    // saved state (reflects what's "committed")
    const [saved, setSaved] = useState(() => JSON.parse(JSON.stringify(DEFAULTS)));
    const [toast, setToast] = useState(null);
    const [activeRole, setActiveRole] = useState('Student');

    const handleChange = useCallback((role, id, val) => {
        setPerms(p => ({ ...p, [role]: { ...p[role], [id]: val } }));
    }, []);

    const handleSave = (role) => {
        setSaved(s => ({ ...s, [role]: { ...perms[role] } }));
        setToast(`${role} permissions saved successfully`);
    };

    const handleReset = (role) => {
        setPerms(p => ({ ...p, [role]: { ...saved[role] } }));
    };

    const handleResetDefault = (role) => {
        setPerms(p => ({ ...p, [role]: { ...DEFAULTS[role] } }));
        setSaved(s => ({ ...s, [role]: { ...DEFAULTS[role] } }));
        setToast(`${role} permissions reset to default`);
    };

    const roles = Object.keys(ROLE_META);

    return (
        <DashboardLayout>
            <div className="rbac-page">

                {/* Header */}
                <div className="rbac-page-hdr">
                    <div className="rbac-hdr-left">
                        <div className="rbac-hdr-icon"><RiShieldCheckLine /></div>
                        <div>
                            <h1 className="rbac-page-title">Roles &amp; Permissions</h1>
                            <p className="rbac-page-sub">Configure access control for each platform role</p>
                        </div>
                    </div>
                    <div className="rbac-hdr-info">
                        <RiInformationLine />
                        <span>Changes take effect immediately on save</span>
                    </div>
                </div>

                {/* Role selector tabs */}
                <div className="rbac-tabs">
                    {roles.map(role => {
                        const meta = ROLE_META[role];
                        const Icon = meta.icon;
                        const isDirty = JSON.stringify(perms[role]) !== JSON.stringify(saved[role]);
                        return (
                            <button
                                key={role}
                                className={`rbac-tab ${activeRole === role ? 'rbac-tab--active' : ''}`}
                                style={activeRole === role ? { '--tab-color': meta.color, '--tab-bg': meta.bg } : {}}
                                onClick={() => setActiveRole(role)}
                            >
                                <Icon />
                                {role}
                                {isDirty && <span className="rbac-tab-dot" />}
                            </button>
                        );
                    })}
                    <div className="rbac-tabs-spacer" />
                    <button
                        className="rbac-btn rbac-btn--default"
                        onClick={() => handleResetDefault(activeRole)}
                    >
                        <RiRefreshLine /> Reset to Default
                    </button>
                </div>

                {/* Active role card */}
                <RoleCard
                    key={activeRole}
                    role={activeRole}
                    perms={perms[activeRole]}
                    saved={saved[activeRole]}
                    onChange={handleChange}
                    onSave={handleSave}
                    onReset={handleReset}
                />

                {/* Summary row: other roles at a glance */}
                <div className="rbac-summary-row">
                    <p className="rbac-summary-title">All Roles Overview</p>
                    <div className="rbac-summary-cards">
                        {roles.map(role => {
                            const meta = ROLE_META[role];
                            const Icon = meta.icon;
                            const total = Object.keys(perms[role]).length;
                            const enabled = Object.values(perms[role]).filter(Boolean).length;
                            const pct = Math.round((enabled / total) * 100);
                            const isDirty = JSON.stringify(perms[role]) !== JSON.stringify(saved[role]);
                            return (
                                <button
                                    key={role}
                                    className={`rbac-sum-card ${activeRole === role ? 'rbac-sum-card--active' : ''}`}
                                    style={{ '--sc-color': meta.color, '--sc-bg': meta.bg }}
                                    onClick={() => setActiveRole(role)}
                                >
                                    <div className="rbac-sum-icon"><Icon /></div>
                                    <div className="rbac-sum-info">
                                        <p className="rbac-sum-name">{role}{isDirty && ' ●'}</p>
                                        <p className="rbac-sum-count">{enabled}/{total} permissions</p>
                                        <div className="rbac-sum-bar">
                                            <div className="rbac-sum-fill" style={{ width: `${pct}%` }} />
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

            </div>

            {/* Toast */}
            {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
        </DashboardLayout>
    );
}
