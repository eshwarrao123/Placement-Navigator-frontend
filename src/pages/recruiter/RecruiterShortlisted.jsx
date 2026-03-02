import React, { useState } from 'react';
import {
    RiUserLine, RiDownloadLine, RiDeleteBin6Line, RiCalendarLine,
    RiStarFill, RiFileTextLine, RiCloseLine, RiGroupLine,
    RiCheckboxCircleLine, RiTimeLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useShortlisted } from '../../context/ShortlistedContext';
import './RecruiterShortlisted.css';

/* ── Helpers ── */
function initials(name) { return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2); }
function matchCls(pct) { return pct >= 70 ? 'sl--green' : pct >= 40 ? 'sl--orange' : 'sl--red'; }

const STATUS_LIST = ['Shortlisted', 'Interview Scheduled', 'Selected', 'Rejected'];

function statusCls(s) {
    switch (s) {
        case 'Shortlisted': return 'sl-badge--shortlisted';
        case 'Interview Scheduled': return 'sl-badge--interview';
        case 'Selected': return 'sl-badge--selected';
        case 'Rejected': return 'sl-badge--rejected';
        default: return '';
    }
}

/* ── Profile Modal (view profile inline) ── */
function ProfileModal({ candidate, onClose, matchPct }) {
    if (!candidate) return null;
    return (
        <div className="sl-modal-bd" onClick={onClose}>
            <div className="sl-modal" onClick={e => e.stopPropagation()}>
                <button className="sl-modal-close" onClick={onClose}><RiCloseLine /></button>
                <div className="sl-modal-hdr">
                    <div className="sl-avatar sl-avatar--lg">{initials(candidate.name)}</div>
                    <div>
                        <h2 className="sl-modal-name">{candidate.name}</h2>
                        <p className="sl-modal-sub">{candidate.branch} · Class of {candidate.gradYear}</p>
                    </div>
                    <span className={`sl-match-badge ${matchCls(matchPct)}`}>{matchPct}% match</span>
                </div>
                <div className="sl-modal-stats">
                    {[['CGPA', candidate.cgpa], ['Skills', candidate.skills?.length ?? '—'],
                    ['Grad', candidate.gradYear], ['Resume', candidate.hasResume ? '✓' : '✗']].map(([l, v]) => (
                        <div key={l} className="sl-mstat">
                            <span className="sl-mstat-val">{v}</span>
                            <span className="sl-mstat-lbl">{l}</span>
                        </div>
                    ))}
                </div>
                {candidate.skills?.length > 0 && (
                    <div className="sl-modal-sec">
                        <h3 className="sl-modal-sec-title">Skills</h3>
                        <div className="sl-modal-skills">
                            {candidate.skills.map(s => <span key={s} className="sl-skill-chip">{s}</span>)}
                        </div>
                    </div>
                )}
                {candidate.interview && (
                    <div className="sl-modal-sec">
                        <h3 className="sl-modal-sec-title">Interview Details</h3>
                        <div className="sl-interview-detail">
                            <span><RiCalendarLine /> {candidate.interview.date}</span>
                            <span><RiTimeLine /> {candidate.interview.time}</span>
                            <span>{candidate.interview.mode}</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ── Schedule Interview Modal ── */
function ScheduleModal({ candidateName, onSave, onClose }) {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [mode, setMode] = useState('Online');
    const [errors, setErrors] = useState({});

    const today = new Date().toISOString().split('T')[0];

    const handleSave = () => {
        const e = {};
        if (!date) e.date = 'Select a date.';
        if (!time) e.time = 'Select a time.';
        if (Object.keys(e).length) { setErrors(e); return; }
        onSave({ date, time, mode });
    };

    return (
        <div className="sl-modal-bd" onClick={onClose}>
            <div className="sl-modal sl-modal--schedule" onClick={e => e.stopPropagation()}>
                <button className="sl-modal-close" onClick={onClose}><RiCloseLine /></button>
                <h2 className="sl-modal-name">Schedule Interview</h2>
                <p className="sl-modal-sub" style={{ marginBottom: 'var(--space-5)' }}>For <strong>{candidateName}</strong></p>

                <div className="sl-sched-grid">
                    <div className="sl-sched-field">
                        <label className="sl-sched-lbl">Interview Date <span className="sl-req">*</span></label>
                        <div className="sl-input-wrap">
                            <RiCalendarLine className="sl-fi" />
                            <input
                                type="date" min={today}
                                className={`sl-input sl-input--icon ${errors.date ? 'sl-input--err' : ''}`}
                                value={date} onChange={e => { setDate(e.target.value); setErrors(v => ({ ...v, date: '' })); }}
                            />
                        </div>
                        {errors.date && <p className="sl-err">{errors.date}</p>}
                    </div>

                    <div className="sl-sched-field">
                        <label className="sl-sched-lbl">Time <span className="sl-req">*</span></label>
                        <div className="sl-input-wrap">
                            <RiTimeLine className="sl-fi" />
                            <input
                                type="time"
                                className={`sl-input sl-input--icon ${errors.time ? 'sl-input--err' : ''}`}
                                value={time} onChange={e => { setTime(e.target.value); setErrors(v => ({ ...v, time: '' })); }}
                            />
                        </div>
                        {errors.time && <p className="sl-err">{errors.time}</p>}
                    </div>
                </div>

                <div className="sl-sched-field">
                    <label className="sl-sched-lbl">Interview Mode</label>
                    <div className="sl-mode-group">
                        {['Online', 'Offline'].map(m => (
                            <button
                                key={m}
                                className={`sl-mode-btn ${mode === m ? 'sl-mode-btn--on' : ''}`}
                                onClick={() => setMode(m)} type="button"
                            >{m}</button>
                        ))}
                    </div>
                </div>

                <div className="sl-sched-footer">
                    <button className="sl-action-btn sl-action-btn--ghost" onClick={onClose}>Cancel</button>
                    <button className="sl-action-btn sl-action-btn--primary" onClick={handleSave}>
                        <RiCheckboxCircleLine /> Save Interview
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
export default function RecruiterShortlisted() {
    const { shortlisted, removeFromShortlist, updateStatus, saveInterview } = useShortlisted();

    const [scheduleFor, setScheduleFor] = useState(null);   // candidate id pending schedule
    const [viewProfile, setViewProfile] = useState(null);   // candidate id for profile modal
    const [filterStatus, setFilterStatus] = useState('');     // '' = all

    /* Trigger status change — if "Interview Scheduled", open schedule modal first */
    const handleStatusChange = (candidate, newStatus) => {
        if (newStatus === 'Interview Scheduled') {
            setScheduleFor(candidate.id);
        } else {
            updateStatus(candidate.id, newStatus);
        }
    };

    /* Save interview from modal */
    const handleSaveInterview = (details) => {
        if (!scheduleFor) return;
        saveInterview(scheduleFor, details);
        setScheduleFor(null);
    };

    /* Filtered list */
    const displayed = filterStatus
        ? shortlisted.filter(c => c.status === filterStatus)
        : shortlisted;

    /* Stats */
    const counts = STATUS_LIST.reduce((acc, s) => {
        acc[s] = shortlisted.filter(c => c.status === s).length;
        return acc;
    }, {});

    const profileCandidate = shortlisted.find(c => c.id === viewProfile);
    const scheduleCandidate = shortlisted.find(c => c.id === scheduleFor);

    return (
        <DashboardLayout>
            <div className="sl-page">

                {/* ── Page Header ── */}
                <div className="sl-page-hdr">
                    <div>
                        <h1 className="sl-page-title">Shortlisted Candidates</h1>
                        <p className="sl-page-sub">Manage your shortlisted candidates and schedule interviews</p>
                    </div>
                    <div className="sl-hdr-badge">
                        <RiStarFill /> {shortlisted.length} candidate{shortlisted.length !== 1 ? 's' : ''} shortlisted
                    </div>
                </div>

                {/* ── Stat Cards ── */}
                <div className="sl-stats-row">
                    {[
                        { label: 'Shortlisted', key: 'Shortlisted', cls: 'sl-stat--blue' },
                        { label: 'Interview Scheduled', key: 'Interview Scheduled', cls: 'sl-stat--cyan' },
                        { label: 'Selected', key: 'Selected', cls: 'sl-stat--green' },
                        { label: 'Rejected', key: 'Rejected', cls: 'sl-stat--red' },
                    ].map(s => (
                        <div
                            key={s.key}
                            className={`sl-stat ${s.cls} ${filterStatus === s.key ? 'sl-stat--active' : ''}`}
                            onClick={() => setFilterStatus(f => f === s.key ? '' : s.key)}
                        >
                            <span className="sl-stat-val">{counts[s.key] || 0}</span>
                            <span className="sl-stat-lbl">{s.label}</span>
                        </div>
                    ))}
                </div>

                {/* ── Filter bar ── */}
                {filterStatus && (
                    <div className="sl-filter-info">
                        Showing: <strong>{filterStatus}</strong>
                        <button onClick={() => setFilterStatus('')} className="sl-clear-filter"><RiCloseLine /> Clear</button>
                    </div>
                )}

                {/* ── Empty state ── */}
                {displayed.length === 0 && (
                    <div className="sl-empty">
                        <RiStarFill className="sl-empty-icon" />
                        <p className="sl-empty-title">{filterStatus ? `No "${filterStatus}" candidates` : 'No candidates shortlisted yet'}</p>
                        <p className="sl-empty-sub">
                            {filterStatus
                                ? 'Try clearing the filter.'
                                : 'Go to Candidate Search and shortlist candidates to see them here.'}
                        </p>
                    </div>
                )}

                {/* ── Desktop Table ── */}
                {displayed.length > 0 && (
                    <div className="sl-table-wrap">
                        <table className="sl-table">
                            <thead>
                                <tr>
                                    <th>Candidate</th>
                                    <th>Branch</th>
                                    <th>CGPA</th>
                                    <th>Match %</th>
                                    <th>Status</th>
                                    <th>Interview</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayed.map(c => (
                                    <tr key={c.id} className={`sl-tr sl-tr--${c.status.toLowerCase().replace(' ', '-')}`}>
                                        {/* Candidate */}
                                        <td>
                                            <div className="sl-td-name">
                                                <div className="sl-avatar">{initials(c.name)}</div>
                                                <div>
                                                    <p className="sl-cname">{c.name}</p>
                                                    <p className="sl-cyear">{c.gradYear}</p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Branch */}
                                        <td><span className="sl-branch">{c.branch}</span></td>

                                        {/* CGPA */}
                                        <td>
                                            <span className={`sl-cgpa ${c.cgpa >= 8.5 ? 'sl-cgpa--hi' : c.cgpa >= 7 ? 'sl-cgpa--mid' : 'sl-cgpa--lo'}`}>
                                                {c.cgpa}
                                            </span>
                                        </td>

                                        {/* Match */}
                                        <td>
                                            <div className="sl-match-wrap">
                                                <span className={`sl-match-pct ${matchCls(c.matchPct ?? 0)}`}>{c.matchPct ?? 0}%</span>
                                                <div className="sl-match-bar">
                                                    <div className={`sl-match-fill ${matchCls(c.matchPct ?? 0)}`} style={{ width: `${c.matchPct ?? 0}%` }} />
                                                </div>
                                            </div>
                                        </td>

                                        {/* Status dropdown */}
                                        <td>
                                            <select
                                                className={`sl-status-select sl-status-select--${c.status.toLowerCase().replace(' ', '-')}`}
                                                value={c.status}
                                                onChange={e => handleStatusChange(c, e.target.value)}
                                            >
                                                {STATUS_LIST.map(s => <option key={s}>{s}</option>)}
                                            </select>
                                        </td>

                                        {/* Interview date */}
                                        <td>
                                            {c.interview ? (
                                                <div className="sl-interview-info">
                                                    <RiCalendarLine />
                                                    <span>{c.interview.date}</span>
                                                    <span className="sl-interview-time">{c.interview.time}</span>
                                                    <span className={`sl-mode-tag sl-mode-tag--${c.interview.mode.toLowerCase()}`}>{c.interview.mode}</span>
                                                </div>
                                            ) : (
                                                c.status === 'Interview Scheduled'
                                                    ? <button className="sl-schedule-btn" onClick={() => setScheduleFor(c.id)}>+ Set Date</button>
                                                    : <span className="sl-no-interview">—</span>
                                            )}
                                        </td>

                                        {/* Actions */}
                                        <td>
                                            <div className="sl-td-actions">
                                                <button className="sl-act-btn sl-act-view" onClick={() => setViewProfile(c.id)} title="View Profile">
                                                    <RiUserLine />
                                                </button>
                                                {c.hasResume && (
                                                    <button className="sl-act-btn sl-act-dl" onClick={() => alert('Resume download simulated!')} title="Download Resume">
                                                        <RiDownloadLine />
                                                    </button>
                                                )}
                                                <button className="sl-act-btn sl-act-del" onClick={() => removeFromShortlist(c.id)} title="Remove from shortlist">
                                                    <RiDeleteBin6Line />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* ── Mobile Cards ── */}
                {displayed.length > 0 && (
                    <div className="sl-cards">
                        {displayed.map(c => (
                            <div key={c.id} className={`sl-card sl-card--${c.status.toLowerCase().replace(' ', '-')}`}>
                                <div className="sl-card-top">
                                    <div className="sl-card-name-row">
                                        <div className="sl-avatar">{initials(c.name)}</div>
                                        <div>
                                            <p className="sl-cname">{c.name}</p>
                                            <p className="sl-branch">{c.branch} · {c.gradYear}</p>
                                        </div>
                                    </div>
                                    <span className={`sl-match-badge ${matchCls(c.matchPct ?? 0)}`}>{c.matchPct ?? 0}%</span>
                                </div>

                                <div className="sl-card-meta">
                                    <span className={`sl-cgpa ${c.cgpa >= 8.5 ? 'sl-cgpa--hi' : c.cgpa >= 7 ? 'sl-cgpa--mid' : 'sl-cgpa--lo'}`}>
                                        CGPA {c.cgpa}
                                    </span>
                                    <span className={`sl-badge ${statusCls(c.status)}`}>{c.status}</span>
                                </div>

                                {c.interview && (
                                    <div className="sl-interview-info">
                                        <RiCalendarLine /> {c.interview.date} · {c.interview.time} · {c.interview.mode}
                                    </div>
                                )}

                                <div className="sl-card-acts">
                                    <select
                                        className={`sl-status-select sl-status-select--${c.status.toLowerCase().replace(' ', '-')}`}
                                        value={c.status}
                                        onChange={e => handleStatusChange(c, e.target.value)}
                                    >
                                        {STATUS_LIST.map(s => <option key={s}>{s}</option>)}
                                    </select>
                                    <button className="sl-act-btn sl-act-view" onClick={() => setViewProfile(c.id)} title="View"><RiUserLine /></button>
                                    <button className="sl-act-btn sl-act-del" onClick={() => removeFromShortlist(c.id)} title="Remove"><RiDeleteBin6Line /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── Modals ── */}
                {viewProfile && (
                    <ProfileModal
                        candidate={profileCandidate}
                        matchPct={profileCandidate?.matchPct ?? 0}
                        onClose={() => setViewProfile(null)}
                    />
                )}
                {scheduleFor && (
                    <ScheduleModal
                        candidateName={scheduleCandidate?.name ?? ''}
                        onSave={handleSaveInterview}
                        onClose={() => setScheduleFor(null)}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
