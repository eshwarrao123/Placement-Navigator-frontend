import React, { useState, useMemo } from 'react';
import {
    RiCalendarLine, RiListCheck, RiTimeLine, RiUserLine,
    RiCheckboxCircleLine, RiCloseCircleLine, RiEditLine, RiCloseLine,
    RiVideoLine, RiMapPinLine, RiFocus3Line,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useShortlisted } from '../../context/ShortlistedContext';
import './RecruiterInterviews.css';

/* ─── Constants ─── */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TODAY = new Date();
TODAY.setHours(0, 0, 0, 0);

const STATUS_COLORS = {
    Scheduled: 'iv--blue',
    Completed: 'iv--green',
    Cancelled: 'iv--red',
};

/* ─── Helpers ─── */
function parseDate(str) { const [y, m, d] = str.split('-').map(Number); return new Date(y, m - 1, d); }
function fmtDate(str) {
    const d = parseDate(str);
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
function fmtTime(t) {
    const [h, m] = t.split(':').map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}
function initials(n) { return n.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2); }

/* ─── Reschedule Modal ─── */
function RescheduleModal({ interview, candidateName, onSave, onClose }) {
    const [date, setDate] = useState(interview?.date || '');
    const [time, setTime] = useState(interview?.time || '');
    const [mode, setMode] = useState(interview?.mode || 'Online');
    const [err, setErr] = useState({});
    const today = new Date().toISOString().split('T')[0];

    const save = () => {
        const e = {};
        if (!date) e.date = 'Select a date.';
        if (!time) e.time = 'Select a time.';
        if (Object.keys(e).length) { setErr(e); return; }
        onSave({ date, time, mode });
    };

    return (
        <div className="iv-modal-bd" onClick={onClose}>
            <div className="iv-modal" onClick={e => e.stopPropagation()}>
                <button className="iv-modal-close" onClick={onClose}><RiCloseLine /></button>
                <h2 className="iv-modal-title">Reschedule Interview</h2>
                <p className="iv-modal-sub">For <strong>{candidateName}</strong></p>

                <div className="iv-sched-grid">
                    <div className="iv-sched-field">
                        <label className="iv-sched-lbl">New Date <span className="iv-req">*</span></label>
                        <div className="iv-input-wrap">
                            <RiCalendarLine className="iv-fi" />
                            <input type="date" min={today} className={`iv-input iv-input--icon ${err.date ? 'iv-input--err' : ''}`}
                                value={date} onChange={e => { setDate(e.target.value); setErr(v => ({ ...v, date: '' })); }} />
                        </div>
                        {err.date && <p className="iv-err">{err.date}</p>}
                    </div>
                    <div className="iv-sched-field">
                        <label className="iv-sched-lbl">New Time <span className="iv-req">*</span></label>
                        <div className="iv-input-wrap">
                            <RiTimeLine className="iv-fi" />
                            <input type="time" className={`iv-input iv-input--icon ${err.time ? 'iv-input--err' : ''}`}
                                value={time} onChange={e => { setTime(e.target.value); setErr(v => ({ ...v, time: '' })); }} />
                        </div>
                        {err.time && <p className="iv-err">{err.time}</p>}
                    </div>
                </div>

                <div className="iv-sched-field">
                    <label className="iv-sched-lbl">Mode</label>
                    <div className="iv-mode-grp">
                        {['Online', 'Offline'].map(m => (
                            <button key={m} type="button" className={`iv-mode-btn ${mode === m ? 'iv-mode-btn--on' : ''}`} onClick={() => setMode(m)}>
                                {m === 'Online' ? <RiVideoLine /> : <RiMapPinLine />} {m}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="iv-modal-footer">
                    <button className="iv-btn iv-btn--ghost" onClick={onClose}>Cancel</button>
                    <button className="iv-btn iv-btn--primary" onClick={save}><RiCheckboxCircleLine /> Save Changes</button>
                </div>
            </div>
        </div>
    );
}

/* ─── Interview Card (list view) ─── */
function InterviewCard({ c, onMarkDone, onCancel, onReschedule }) {
    const isPast = parseDate(c.interview.date) < TODAY;
    return (
        <div className={`iv-card ${isPast && c.interviewStatus === 'Scheduled' ? 'iv-card--overdue' : ''}`}>
            <div className="iv-card-left">
                <div className="iv-avatar">{initials(c.name)}</div>
                <div className="iv-card-info">
                    <p className="iv-cname">{c.name}</p>
                    <p className="iv-job">{c.jobTitle}</p>
                    <div className="iv-card-meta">
                        <span><RiCalendarLine />{fmtDate(c.interview.date)}</span>
                        <span><RiTimeLine />{fmtTime(c.interview.time)}</span>
                        <span className={`iv-mode-tag iv-mode-tag--${c.interview.mode.toLowerCase()}`}>
                            {c.interview.mode === 'Online' ? <RiVideoLine /> : <RiMapPinLine />}
                            {c.interview.mode}
                        </span>
                    </div>
                </div>
            </div>
            <div className="iv-card-right">
                <span className={`iv-status-badge ${STATUS_COLORS[c.interviewStatus] ?? ''}`}>
                    {c.interviewStatus}
                </span>
                {c.interviewStatus === 'Scheduled' && (
                    <div className="iv-card-actions">
                        <button className="iv-act-btn iv-act-done" onClick={() => onMarkDone(c.id)} title="Mark Completed">
                            <RiCheckboxCircleLine />
                        </button>
                        <button className="iv-act-btn iv-act-reschedule" onClick={() => onReschedule(c)} title="Reschedule">
                            <RiEditLine />
                        </button>
                        <button className="iv-act-btn iv-act-cancel" onClick={() => onCancel(c.id)} title="Cancel">
                            <RiCloseCircleLine />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ─── Calendar View ─── */
function CalendarView({ interviews, year, month, onPrev, onNext }) {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // map date string → interviews for quick lookup
    const byDate = {};
    interviews.forEach(c => {
        const d = c.interview.date;
        if (!byDate[d]) byDate[d] = [];
        byDate[d].push(c);
    });

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    const todayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(TODAY.getDate()).padStart(2, '0')}`;

    return (
        <div className="iv-cal">
            <div className="iv-cal-nav">
                <button className="iv-cal-nav-btn" onClick={onPrev}>‹</button>
                <h3 className="iv-cal-month">{MONTHS[month]} {year}</h3>
                <button className="iv-cal-nav-btn" onClick={onNext}>›</button>
            </div>
            <div className="iv-cal-dow">
                {DOW.map(d => <div key={d} className="iv-cal-dow-cell">{d}</div>)}
            </div>
            <div className="iv-cal-grid">
                {cells.map((day, i) => {
                    if (!day) return <div key={`e${i}`} className="iv-cal-cell iv-cal-cell--empty" />;
                    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const dayIvs = byDate[dateStr] || [];
                    const isToday = dateStr === todayStr;
                    return (
                        <div key={day} className={`iv-cal-cell ${isToday ? 'iv-cal-cell--today' : ''} ${dayIvs.length ? 'iv-cal-cell--has' : ''}`}>
                            <span className="iv-cal-day">{day}</span>
                            <div className="iv-cal-dots">
                                {dayIvs.slice(0, 3).map(c => (
                                    <span key={c.id} className={`iv-cal-dot ${STATUS_COLORS[c.interviewStatus] ?? ''}`} title={`${c.name} — ${fmtTime(c.interview.time)}`} />
                                ))}
                                {dayIvs.length > 3 && <span className="iv-cal-more">+{dayIvs.length - 3}</span>}
                            </div>
                            {dayIvs.length > 0 && (
                                <div className="iv-cal-tooltip">
                                    {dayIvs.map(c => (
                                        <div key={c.id} className="iv-cal-tip-row">
                                            <span className={`iv-cal-tip-dot ${STATUS_COLORS[c.interviewStatus] ?? ''}`} />
                                            <span>{c.name}</span>
                                            <span className="iv-cal-tip-time">{fmtTime(c.interview.time)}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════ */
export default function RecruiterInterviews() {
    const { shortlisted, updateInterviewStatus, rescheduleInterview } = useShortlisted();

    /* Pull candidates that have an interview */
    const allInterviews = useMemo(() =>
        shortlisted.filter(c => c.interview),
        [shortlisted]);

    /* Filters */
    const [filterStatus, setFilterStatus] = useState('');
    const [filterJob, setFilterJob] = useState('');
    const [filterDate, setFilterDate] = useState('');
    const [viewMode, setViewMode] = useState('list'); // 'list' | 'calendar'

    /* Calendar navigation */
    const [calYear, setCalYear] = useState(new Date().getFullYear());
    const [calMonth, setCalMonth] = useState(new Date().getMonth());

    /* Reschedule modal */
    const [rescheduleFor, setRescheduleFor] = useState(null);

    /* Filtered list */
    const filtered = useMemo(() => {
        let list = allInterviews;
        if (filterStatus) list = list.filter(c => c.interviewStatus === filterStatus);
        if (filterJob) list = list.filter(c => c.jobTitle === filterJob);
        if (filterDate) list = list.filter(c => c.interview.date === filterDate);
        return list;
    }, [allInterviews, filterStatus, filterJob, filterDate]);

    /* Calendar interviews (month view — ignore other filters on calendar) */
    const calInterviews = useMemo(() => {
        const prefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
        return allInterviews.filter(c => c.interview.date.startsWith(prefix));
    }, [allInterviews, calYear, calMonth]);

    /* Split list into upcoming / past */
    const upcoming = filtered.filter(c => {
        const d = parseDate(c.interview.date);
        return d >= TODAY || c.interviewStatus === 'Scheduled';
    }).sort((a, b) => a.interview.date.localeCompare(b.interview.date));

    const past = filtered.filter(c => {
        const d = parseDate(c.interview.date);
        return d < TODAY && c.interviewStatus !== 'Scheduled';
    }).sort((a, b) => b.interview.date.localeCompare(a.interview.date));

    /* Actions */
    const markDone = (id) => updateInterviewStatus(id, 'Completed');
    const cancelOne = (id) => updateInterviewStatus(id, 'Cancelled');
    const doReschedule = (details) => {
        if (rescheduleFor) rescheduleInterview(rescheduleFor.id, details);
        setRescheduleFor(null);
    };

    /* Unique job titles for filter */
    const allJobs = [...new Set(allInterviews.map(c => c.jobTitle))];

    /* Summary counts */
    const counts = {
        total: allInterviews.length,
        scheduled: allInterviews.filter(c => c.interviewStatus === 'Scheduled').length,
        completed: allInterviews.filter(c => c.interviewStatus === 'Completed').length,
        cancelled: allInterviews.filter(c => c.interviewStatus === 'Cancelled').length,
    };

    const prevMonth = () => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); } else setCalMonth(m => m - 1); };
    const nextMonth = () => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); } else setCalMonth(m => m + 1); };

    const rescheduling = shortlisted.find(c => c.id === rescheduleFor?.id);

    return (
        <DashboardLayout>
            <div className="iv-page">

                {/* Header */}
                <div className="iv-page-hdr">
                    <div>
                        <h1 className="iv-page-title">Interview Management</h1>
                        <p className="iv-page-sub">Track and manage all scheduled interviews</p>
                    </div>
                    <div className="iv-view-toggle">
                        <button className={`iv-toggle-btn ${viewMode === 'list' ? 'iv-toggle-btn--on' : ''}`} onClick={() => setViewMode('list')}>
                            <RiListCheck /> List
                        </button>
                        <button className={`iv-toggle-btn ${viewMode === 'calendar' ? 'iv-toggle-btn--on' : ''}`} onClick={() => setViewMode('calendar')}>
                            <RiCalendarLine /> Calendar
                        </button>
                    </div>
                </div>

                {/* Stat cards */}
                <div className="iv-stats">
                    {[
                        { label: 'Total', val: counts.total, cls: 'iv-stat--total' },
                        { label: 'Scheduled', val: counts.scheduled, cls: 'iv-stat--scheduled' },
                        { label: 'Completed', val: counts.completed, cls: 'iv-stat--completed' },
                        { label: 'Cancelled', val: counts.cancelled, cls: 'iv-stat--cancelled' },
                    ].map(s => (
                        <div key={s.label} className={`iv-stat ${s.cls}`}>
                            <span className="iv-stat-val">{s.val}</span>
                            <span className="iv-stat-lbl">{s.label}</span>
                        </div>
                    ))}
                </div>

                {/* ════ CALENDAR VIEW ════ */}
                {viewMode === 'calendar' && (
                    <div className="iv-cal-wrap">
                        <CalendarView
                            interviews={calInterviews}
                            year={calYear} month={calMonth}
                            onPrev={prevMonth} onNext={nextMonth}
                        />
                        {/* Legend */}
                        <div className="iv-cal-legend">
                            {Object.entries(STATUS_COLORS).map(([s, cls]) => (
                                <span key={s} className="iv-legend-item">
                                    <span className={`iv-cal-dot ${cls}`} />{s}
                                </span>
                            ))}
                        </div>
                        {/* Interviews this month (list below calendar) */}
                        {calInterviews.length > 0 && (
                            <div className="iv-cal-list">
                                <h3 className="iv-cal-list-title">Interviews in {MONTHS[calMonth]}</h3>
                                {calInterviews
                                    .sort((a, b) => a.interview.date.localeCompare(b.interview.date) || a.interview.time.localeCompare(b.interview.time))
                                    .map(c => (
                                        <InterviewCard
                                            key={c.id} c={c}
                                            onMarkDone={markDone} onCancel={cancelOne} onReschedule={setRescheduleFor}
                                        />
                                    ))}
                            </div>
                        )}
                        {calInterviews.length === 0 && (
                            <div className="iv-cal-empty">
                                <RiFocus3Line className="iv-empty-icon" />
                                <p>No interviews in {MONTHS[calMonth]} {calYear}</p>
                            </div>
                        )}
                    </div>
                )}

                {/* ════ LIST VIEW ════ */}
                {viewMode === 'list' && (
                    <div className="iv-list-wrap">
                        {/* Filters */}
                        <div className="iv-filters">
                            <div className="iv-filter-group">
                                <label className="iv-filter-lbl">Status</label>
                                <select className="iv-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
                                    <option value="">All</option>
                                    {['Scheduled', 'Completed', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="iv-filter-group">
                                <label className="iv-filter-lbl">Job Title</label>
                                <select className="iv-select" value={filterJob} onChange={e => setFilterJob(e.target.value)}>
                                    <option value="">All Jobs</option>
                                    {allJobs.map(j => <option key={j}>{j}</option>)}
                                </select>
                            </div>
                            <div className="iv-filter-group">
                                <label className="iv-filter-lbl">Date</label>
                                <input type="date" className="iv-select" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
                            </div>
                            {(filterStatus || filterJob || filterDate) && (
                                <button className="iv-clear-btn" onClick={() => { setFilterStatus(''); setFilterJob(''); setFilterDate(''); }}>
                                    <RiCloseLine /> Clear
                                </button>
                            )}
                        </div>

                        {/* Upcoming */}
                        <div className="iv-section">
                            <h2 className="iv-section-title">
                                Upcoming <span className="iv-section-count">{upcoming.length}</span>
                            </h2>
                            {upcoming.length === 0 && (
                                <div className="iv-empty">
                                    <RiCalendarLine className="iv-empty-icon" />
                                    <p>No upcoming interviews</p>
                                </div>
                            )}
                            <div className="iv-cards">
                                {upcoming.map(c => (
                                    <InterviewCard key={c.id} c={c} onMarkDone={markDone} onCancel={cancelOne} onReschedule={setRescheduleFor} />
                                ))}
                            </div>
                        </div>

                        {/* Past */}
                        {past.length > 0 && (
                            <div className="iv-section">
                                <h2 className="iv-section-title iv-section-title--muted">
                                    Past <span className="iv-section-count">{past.length}</span>
                                </h2>
                                <div className="iv-cards">
                                    {past.map(c => (
                                        <InterviewCard key={c.id} c={c} onMarkDone={markDone} onCancel={cancelOne} onReschedule={setRescheduleFor} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Reschedule Modal */}
                {rescheduleFor && rescheduling && (
                    <RescheduleModal
                        interview={rescheduling.interview}
                        candidateName={rescheduling.name}
                        onSave={doReschedule}
                        onClose={() => setRescheduleFor(null)}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
