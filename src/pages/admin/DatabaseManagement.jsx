import React, { useState } from 'react';
import {
    RiDatabase2Line, RiGroupLine, RiUserLine, RiBriefcaseLine,
    RiFilePaperLine, RiBuilding2Line, RiTimeLine, RiHardDriveLine,
    RiEyeLine, RiDeleteBinLine, RiDownloadLine, RiUploadLine,
    RiSaveLine, RiRefreshLine, RiAlertLine, RiCheckboxCircleLine,
    RiCloseLine, RiTable2, RiLoader4Line, RiShieldLine,
    RiFileUserLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './DatabaseManagement.css';

/* ═══════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════ */
const INIT_COLLECTIONS = [
    { id: 'users', name: 'users', docs: 22, size: '18 KB', lastMod: '2026-03-01' },
    { id: 'students', name: 'students', docs: 12, size: '24 KB', lastMod: '2026-03-01' },
    { id: 'recruiters', name: 'recruiters', docs: 6, size: '11 KB', lastMod: '2026-02-28' },
    { id: 'applications', name: 'applications', docs: 148, size: '96 KB', lastMod: '2026-03-01' },
    { id: 'drives', name: 'placement_drives', docs: 14, size: '22 KB', lastMod: '2026-02-28' },
    { id: 'internships', name: 'internships', docs: 18, size: '31 KB', lastMod: '2026-02-27' },
    { id: 'jobs', name: 'jobs', docs: 34, size: '45 KB', lastMod: '2026-02-26' },
    { id: 'interviews', name: 'interviews', docs: 43, size: '38 KB', lastMod: '2026-02-25' },
    { id: 'notifications', name: 'notifications', docs: 312, size: '128 KB', lastMod: '2026-03-01' },
    { id: 'sessions', name: 'sessions', docs: 89, size: '54 KB', lastMod: '2026-03-01' },
    { id: 'audit_logs', name: 'audit_logs', docs: 1204, size: '476 KB', lastMod: '2026-03-01' },
    { id: 'reports', name: 'reports', docs: 7, size: '18 KB', lastMod: '2026-02-20' },
];

const BACKUPS = [
    { id: 1, name: 'backup_2026-02-28_22-00.zip', size: '1.2 MB', date: '2026-02-28 22:00', status: 'success' },
    { id: 2, name: 'backup_2026-02-21_22-00.zip', size: '1.1 MB', date: '2026-02-21 22:00', status: 'success' },
    { id: 3, name: 'backup_2026-02-14_22-00.zip', size: '0.9 MB', date: '2026-02-14 22:00', status: 'success' },
];

function fmtDate(d) {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ─── Toast ─── */
function Toast({ msg, type = 'success', onDone }) {
    React.useEffect(() => { const t = setTimeout(onDone, 3000); return () => clearTimeout(t); }, []);
    return (
        <div className={`db-toast db-toast--${type}`}>
            {type === 'success' ? <RiCheckboxCircleLine /> : <RiAlertLine />}
            {msg}
        </div>
    );
}

/* ─── Confirm Modal ─── */
function ConfirmModal({ title, desc, action, danger, onConfirm, onClose }) {
    const [input, setInput] = useState('');
    const CONFIRM_WORD = 'CONFIRM';
    const needsInput = danger;
    const canProceed = !needsInput || input === CONFIRM_WORD;

    return (
        <div className="db-modal-bd" onClick={onClose}>
            <div className="db-modal" onClick={e => e.stopPropagation()}>
                <button className="db-modal-close" onClick={onClose}><RiCloseLine /></button>
                <div className={`db-modal-icon-wrap ${danger ? 'db-modal-icon--danger' : ''}`}>
                    <RiAlertLine />
                </div>
                <h3 className="db-modal-title">{title}</h3>
                <p className="db-modal-desc">{desc}</p>
                {needsInput && (
                    <div className="db-modal-confirm-input">
                        <p className="db-modal-confirm-lbl">Type <strong>{CONFIRM_WORD}</strong> to proceed:</p>
                        <input
                            className="db-modal-input"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder={CONFIRM_WORD}
                            autoFocus
                        />
                    </div>
                )}
                <div className="db-modal-actions">
                    <button className="db-btn db-btn--ghost" onClick={onClose}>Cancel</button>
                    <button
                        className={`db-btn ${danger ? 'db-btn--danger' : 'db-btn--primary'}`}
                        disabled={!canProceed}
                        onClick={() => { if (canProceed) { onConfirm(); onClose(); } }}
                    >
                        {action}
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ─── Backup Progress ─── */
function BackupProgress({ label, onDone }) {
    const [pct, setPct] = React.useState(0);
    React.useEffect(() => {
        const step = () => setPct(p => {
            if (p >= 100) { onDone(); return 100; }
            return p + Math.random() * 12 + 4;
        });
        const id = setInterval(step, 180);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="db-progress-wrap">
            <div className="db-progress-hdr">
                <RiLoader4Line className="db-progress-spin" />
                <span>{label}</span>
                <span className="db-progress-pct">{Math.min(100, Math.round(pct))}%</span>
            </div>
            <div className="db-progress-bar">
                <div className="db-progress-fill" style={{ width: `${Math.min(100, pct)}%` }} />
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function DatabaseManagement() {
    const [collections, setCollections] = useState(INIT_COLLECTIONS);
    const [backups, setBackups] = useState(BACKUPS);
    const [toast, setToast] = useState(null);
    const [modal, setModal] = useState(null);
    const [backing, setBacking] = useState(false);
    const [restoring, setRestoring] = useState(false);
    const [viewColl, setViewColl] = useState(null);

    const showToast = (msg, type = 'success') => setToast({ msg, type });

    /* Derived stats */
    const totalDocs = collections.reduce((s, c) => s + c.docs, 0);
    const dbSizeKB = collections.reduce((s, c) => s + parseInt(c.size), 0);
    const dbSizeStr = dbSizeKB > 1024 ? `${(dbSizeKB / 1024).toFixed(1)} MB` : `${dbSizeKB} KB`;

    /* Overview cards derived */
    const get = id => collections.find(c => c.id === id)?.docs ?? 0;
    const OVERVIEW = [
        { icon: RiGroupLine, label: 'Total Users', val: get('users'), color: '#3B82F6' },
        { icon: RiUserLine, label: 'Total Students', val: get('students'), color: '#8B5CF6' },
        { icon: RiBriefcaseLine, label: 'Total Recruiters', val: get('recruiters'), color: '#0891B2' },
        { icon: RiFilePaperLine, label: 'Total Applications', val: get('applications'), color: '#16A34A' },
        { icon: RiBuilding2Line, label: 'Total Drives', val: get('drives'), color: '#F59E0B' },
        { icon: RiFileUserLine, label: 'Total Internships', val: get('internships'), color: '#EC4899' },
        { icon: RiHardDriveLine, label: 'Database Size', val: dbSizeStr, color: '#64748B', raw: true },
        { icon: RiTimeLine, label: 'Last Backup', val: fmtDate(backups[0]?.date?.split(' ')[0]), color: '#059669', raw: true },
    ];

    /* Actions */
    const clearCollection = (id) => {
        setCollections(p => p.map(c => c.id === id ? { ...c, docs: 0, size: '0 KB' } : c));
        showToast(`Collection "${id}" cleared`);
    };
    const exportCollection = (id) => showToast(`Export of "${id}" started (mock)`);
    const createBackup = () => {
        setBacking(true);
    };
    const onBackupDone = () => {
        setBacking(false);
        const now = new Date();
        const name = `backup_${now.toISOString().slice(0, 10)}_${String(now.getHours()).padStart(2, '0')}-${String(now.getMinutes()).padStart(2, '0')}.zip`;
        setBackups(p => [{ id: Date.now(), name, size: '1.3 MB', date: now.toLocaleString('en-IN'), status: 'success' }, ...p]);
        showToast('Backup created successfully!');
    };
    const triggerRestore = () => {
        setRestoring(true);
    };
    const onRestoreDone = () => {
        setRestoring(false);
        showToast('System restored from backup!');
    };
    const dangerClearAll = () => {
        setCollections(p => p.map(c => ({ ...c, docs: 0, size: '0 KB' })));
        showToast('All collections cleared (mock)', 'warn');
    };
    const dangerReset = () => {
        setCollections(INIT_COLLECTIONS);
        showToast('System reset to defaults (mock)');
    };

    return (
        <DashboardLayout>
            <div className="db-page">

                {/* ── Header ── */}
                <div className="db-page-hdr">
                    <div className="db-hdr-left">
                        <div className="db-hdr-icon"><RiDatabase2Line /></div>
                        <div>
                            <h1 className="db-page-title">Database Management</h1>
                            <p className="db-page-sub">Manage collections, backups and system data</p>
                        </div>
                    </div>
                    <div className="db-hdr-meta">
                        <span className="db-hdr-meta-chip"><RiTable2 />{collections.length} Collections</span>
                        <span className="db-hdr-meta-chip"><RiFilePaperLine />{totalDocs.toLocaleString()} Documents</span>
                    </div>
                </div>

                {/* ── Overview Cards ── */}
                <div className="db-overview-grid">
                    {OVERVIEW.map(o => (
                        <div key={o.label} className="db-ov-card" style={{ '--ov-color': o.color }}>
                            <div className="db-ov-icon"><o.icon /></div>
                            <div className="db-ov-info">
                                <p className="db-ov-val">{o.raw ? o.val : o.val.toLocaleString()}</p>
                                <p className="db-ov-lbl">{o.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Collections List ── */}
                <div className="db-section">
                    <div className="db-section-hdr">
                        <h2 className="db-section-title"><RiTable2 /> Collections</h2>
                        <p className="db-section-sub">{collections.length} collections · {totalDocs.toLocaleString()} total documents</p>
                    </div>
                    <div className="db-table-wrap">
                        <table className="db-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Collection Name</th>
                                    <th>Documents</th>
                                    <th>Size</th>
                                    <th>Last Modified</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {collections.map((c, i) => (
                                    <tr key={c.id}>
                                        <td className="db-td-num">{i + 1}</td>
                                        <td>
                                            <div className="db-coll-name">
                                                <RiDatabase2Line className="db-coll-icon" />
                                                <span>{c.name}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`db-doc-count ${c.docs === 0 ? 'db-doc-count--empty' : ''}`}>
                                                {c.docs.toLocaleString()}
                                            </span>
                                        </td>
                                        <td className="db-td-size">{c.size}</td>
                                        <td className="db-td-date">{fmtDate(c.lastMod)}</td>
                                        <td>
                                            <div className="db-coll-actions">
                                                <button className="db-act-btn db-act-view" onClick={() => setViewColl(c)} title="View Collection"><RiEyeLine /></button>
                                                <button className="db-act-btn db-act-export" onClick={() => exportCollection(c.id)} title="Export"><RiDownloadLine /></button>
                                                <button className="db-act-btn db-act-clear" onClick={() => setModal({
                                                    title: `Clear "${c.name}" Collection`,
                                                    desc: `This will remove all ${c.docs} documents from the "${c.name}" collection. This action cannot be undone.`,
                                                    action: 'Clear Collection',
                                                    danger: false,
                                                    onConfirm: () => clearCollection(c.id),
                                                })} title="Clear Collection"><RiDeleteBinLine /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ── Backup & Restore ── */}
                <div className="db-section">
                    <div className="db-section-hdr">
                        <h2 className="db-section-title"><RiSaveLine /> Backup &amp; Restore</h2>
                    </div>
                    <div className="db-backup-grid">

                        {/* Create Backup */}
                        <div className="db-backup-card">
                            <div className="db-backup-card-hdr">
                                <RiSaveLine className="db-backup-icon db-backup-icon--green" />
                                <div>
                                    <h3 className="db-backup-title">Create Backup</h3>
                                    <p className="db-backup-desc">Generate a full system snapshot</p>
                                </div>
                            </div>
                            {backing
                                ? <BackupProgress label="Creating backup…" onDone={onBackupDone} />
                                : <button className="db-btn db-btn--primary db-btn--full" onClick={createBackup}>
                                    <RiSaveLine /> Create Backup
                                </button>
                            }
                        </div>

                        {/* Download Backups */}
                        <div className="db-backup-card">
                            <div className="db-backup-card-hdr">
                                <RiDownloadLine className="db-backup-icon db-backup-icon--blue" />
                                <div>
                                    <h3 className="db-backup-title">Download Backup</h3>
                                    <p className="db-backup-desc">Available snapshots</p>
                                </div>
                            </div>
                            <div className="db-backup-list">
                                {backups.map(b => (
                                    <div key={b.id} className="db-backup-item">
                                        <div className="db-backup-item-info">
                                            <p className="db-backup-item-name">{b.name}</p>
                                            <p className="db-backup-item-meta">{b.size} · {b.date}</p>
                                        </div>
                                        <button className="db-act-btn db-act-export" onClick={() => showToast(`Downloading ${b.name} (mock)`)} title="Download">
                                            <RiDownloadLine />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Restore */}
                        <div className="db-backup-card">
                            <div className="db-backup-card-hdr">
                                <RiUploadLine className="db-backup-icon db-backup-icon--amber" />
                                <div>
                                    <h3 className="db-backup-title">Restore Backup</h3>
                                    <p className="db-backup-desc">Upload a .zip backup file</p>
                                </div>
                            </div>
                            {restoring
                                ? <BackupProgress label="Restoring backup…" onDone={onRestoreDone} />
                                : <>
                                    <label className="db-upload-label">
                                        <input type="file" accept=".zip,.json" className="db-upload-input" onChange={() => setModal({
                                            title: 'Restore from Backup',
                                            desc: 'This will overwrite current data with the selected backup file. Existing data will be replaced.',
                                            action: 'Restore Now',
                                            danger: false,
                                            onConfirm: triggerRestore,
                                        })} />
                                        <RiUploadLine /> Choose backup file
                                    </label>
                                    <p className="db-upload-hint">Accepts .zip or .json files</p>
                                </>
                            }
                        </div>
                    </div>
                </div>

                {/* ── Danger Zone ── */}
                <div className="db-section db-danger-zone">
                    <div className="db-section-hdr">
                        <h2 className="db-section-title db-section-title--danger"><RiAlertLine /> Danger Zone</h2>
                        <p className="db-section-sub db-section-sub--danger">These actions are irreversible. Proceed with extreme caution.</p>
                    </div>
                    <div className="db-danger-grid">
                        <div className="db-danger-card">
                            <div className="db-danger-card-info">
                                <h3 className="db-danger-card-title">Clear All Data</h3>
                                <p className="db-danger-card-desc">Removes all documents from every collection. The schema remains intact but all records are deleted.</p>
                            </div>
                            <button className="db-btn db-btn--danger" onClick={() => setModal({
                                title: 'Clear All Data',
                                desc: 'This will permanently delete ALL documents from ALL collections. This is irreversible.',
                                action: 'Clear All Data',
                                danger: true,
                                onConfirm: dangerClearAll,
                            })}>
                                <RiDeleteBinLine /> Clear All Data
                            </button>
                        </div>
                        <div className="db-danger-card">
                            <div className="db-danger-card-info">
                                <h3 className="db-danger-card-title">Reset System</h3>
                                <p className="db-danger-card-desc">Resets the platform to its factory defaults including all configurations, permissions, and user data.</p>
                            </div>
                            <button className="db-btn db-btn--danger" onClick={() => setModal({
                                title: 'Reset Entire System',
                                desc: 'This resets ALL data and configuration to factory defaults. Every user account, application, and drive record will be wiped.',
                                action: 'Reset System',
                                danger: true,
                                onConfirm: dangerReset,
                            })}>
                                <RiRefreshLine /> Reset System
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {/* ── Collection View Modal ── */}
            {viewColl && (
                <div className="db-modal-bd" onClick={() => setViewColl(null)}>
                    <div className="db-modal db-modal--lg" onClick={e => e.stopPropagation()}>
                        <button className="db-modal-close" onClick={() => setViewColl(null)}><RiCloseLine /></button>
                        <div className="db-coll-modal-hdr">
                            <RiDatabase2Line className="db-coll-modal-icon" />
                            <div>
                                <h3 className="db-modal-title">{viewColl.name}</h3>
                                <p className="db-modal-desc">{viewColl.docs} documents · {viewColl.size}</p>
                            </div>
                        </div>
                        <div className="db-coll-stats">
                            {[
                                { label: 'Collection', val: viewColl.name },
                                { label: 'Documents', val: viewColl.docs.toLocaleString() },
                                { label: 'Size on Disk', val: viewColl.size },
                                { label: 'Last Modified', val: fmtDate(viewColl.lastMod) },
                                { label: 'Status', val: viewColl.docs > 0 ? 'Active' : 'Empty' },
                            ].map(f => (
                                <div key={f.label} className="db-coll-stat-item">
                                    <p className="db-coll-stat-lbl">{f.label}</p>
                                    <p className="db-coll-stat-val">{f.val}</p>
                                </div>
                            ))}
                        </div>
                        <p className="db-coll-note">Document preview not available in demo mode.</p>
                        <div className="db-modal-actions">
                            <button className="db-btn db-btn--ghost" onClick={() => setViewColl(null)}>Close</button>
                            <button className="db-btn db-btn--primary" onClick={() => { exportCollection(viewColl.id); setViewColl(null); }}>
                                <RiDownloadLine /> Export Collection
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Confirm Modal ── */}
            {modal && (
                <ConfirmModal {...modal} onClose={() => setModal(null)} />
            )}

            {/* ── Toast ── */}
            {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
        </DashboardLayout>
    );
}
