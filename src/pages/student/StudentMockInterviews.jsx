import React, { useState, useMemo } from 'react';
import {
    RiCalendarLine,
    RiTimeLine,
    RiUserLine,
    RiVideoLine,
    RiMapPinLine,
    RiCheckboxCircleLine,
    RiCloseCircleLine,
    RiCalendarCheckLine,
    RiFilterLine,
    RiCodeSSlashLine,
    RiBuilding2Line,
    RiBrainLine,
    RiGroupLine,
    RiMedalLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './StudentMockInterviews.css';

/* ═══════════════════════════════════════════════════════
   MOCK DATA — Available Interview Slots
═══════════════════════════════════════════════════════ */
const SLOT_TEMPLATES = [
    {
        id: 1, type: 'Technical', mode: 'Online',
        interviewer: 'Arjun Mehta', role: 'Senior SDE @ Google',
        avatar: 'AM', avatarBg: '#4285F4', avatarFg: '#fff',
        date: '2026-03-05', time: '10:00 AM', duration: '60 min',
        topics: ['DSA', 'System Design'],
        rating: 4.9, sessions: 142,
    },
    {
        id: 2, type: 'HR', mode: 'Online',
        interviewer: 'Priya Sharma', role: 'HR Manager @ Infosys',
        avatar: 'PS', avatarBg: '#10B981', avatarFg: '#fff',
        date: '2026-03-05', time: '2:00 PM', duration: '45 min',
        topics: ['Behavioural', 'Communication'],
        rating: 4.8, sessions: 98,
    },
    {
        id: 3, type: 'Technical', mode: 'Offline',
        interviewer: 'Rohan Das', role: 'Tech Lead @ Razorpay',
        avatar: 'RD', avatarBg: '#2D9CDB', avatarFg: '#fff',
        date: '2026-03-06', time: '11:00 AM', duration: '60 min',
        topics: ['React', 'JavaScript', 'Node.js'],
        rating: 4.7, sessions: 76,
    },
    {
        id: 4, type: 'System Design', mode: 'Online',
        interviewer: 'Sneha Iyer', role: 'Architect @ Amazon',
        avatar: 'SI', avatarBg: '#FF9900', avatarFg: '#fff',
        date: '2026-03-06', time: '4:00 PM', duration: '90 min',
        topics: ['HLD', 'LLD', 'Scalability'],
        rating: 5.0, sessions: 210,
    },
    {
        id: 5, type: 'HR', mode: 'Offline',
        interviewer: 'Karan Verma', role: 'Talent Acquisition @ Flipkart',
        avatar: 'KV', avatarBg: '#F74F00', avatarFg: '#fff',
        date: '2026-03-07', time: '10:30 AM', duration: '45 min',
        topics: ['Resume Review', 'STAR Method'],
        rating: 4.6, sessions: 55,
    },
    {
        id: 6, type: 'Technical', mode: 'Online',
        interviewer: 'Ankit Joshi', role: 'SDE-2 @ Microsoft',
        avatar: 'AJ', avatarBg: '#0078D4', avatarFg: '#fff',
        date: '2026-03-07', time: '3:00 PM', duration: '60 min',
        topics: ['DSA', 'Problem Solving', 'OOP'],
        rating: 4.8, sessions: 120,
    },
    {
        id: 7, type: 'System Design', mode: 'Online',
        interviewer: 'Meera Nair', role: 'Principal Engineer @ Swiggy',
        avatar: 'MN', avatarBg: '#FC8019', avatarFg: '#fff',
        date: '2026-03-08', time: '9:30 AM', duration: '90 min',
        topics: ['Microservices', 'API Design', 'DB'],
        rating: 4.9, sessions: 183,
    },
    {
        id: 8, type: 'Technical', mode: 'Offline',
        interviewer: 'Vikram Singh', role: 'Engineering Manager @ CRED',
        avatar: 'VS', avatarBg: '#1A1A2E', avatarFg: '#fff',
        date: '2026-03-08', time: '1:00 PM', duration: '60 min',
        topics: ['Python', 'Backend', 'SQL'],
        rating: 4.7, sessions: 89,
    },
    {
        id: 9, type: 'Group Discussion', mode: 'Online',
        interviewer: 'Nadia Khan', role: 'Campus Coordinator @ TCS',
        avatar: 'NK', avatarBg: '#8B5CF6', avatarFg: '#fff',
        date: '2026-03-09', time: '11:00 AM', duration: '45 min',
        topics: ['GD Skills', 'Leadership', 'Team Work'],
        rating: 4.5, sessions: 62,
    },
    {
        id: 10, type: 'Technical', mode: 'Online',
        interviewer: 'Dev Kapoor', role: 'SDE-3 @ PhonePe',
        avatar: 'DK', avatarBg: '#5F259F', avatarFg: '#fff',
        date: '2026-03-10', time: '10:00 AM', duration: '60 min',
        topics: ['React', 'TypeScript', 'GraphQL'],
        rating: 4.8, sessions: 110,
    },
    {
        id: 11, type: 'HR', mode: 'Online',
        interviewer: 'Ritu Gupta', role: 'People Partner @ Razorpay',
        avatar: 'RG', avatarBg: '#E23744', avatarFg: '#fff',
        date: '2026-03-10', time: '3:30 PM', duration: '45 min',
        topics: ['Culture Fit', 'Salary Negotiation'],
        rating: 4.9, sessions: 134,
    },
    {
        id: 12, type: 'System Design', mode: 'Offline',
        interviewer: 'Suresh Babu', role: 'VP Engineering @ Freshworks',
        avatar: 'SB', avatarBg: '#16A34A', avatarFg: '#fff',
        date: '2026-03-11', time: '2:00 PM', duration: '90 min',
        topics: ['Cloud Architecture', 'SLAs', 'Trade-offs'],
        rating: 4.8, sessions: 97,
    },
];

const TYPE_CONFIG = {
    'Technical': { cls: 'type--tech', icon: RiCodeSSlashLine },
    'HR': { cls: 'type--hr', icon: RiUserLine },
    'System Design': { cls: 'type--sd', icon: RiBuilding2Line },
    'Group Discussion': { cls: 'type--gd', icon: RiGroupLine },
};

const STATUS_CONFIG = {
    Scheduled: { cls: 'st--scheduled', label: 'Scheduled' },
    Completed: { cls: 'st--completed', label: 'Completed' },
    Cancelled: { cls: 'st--cancelled', label: 'Cancelled' },
};

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', weekday: 'short' });
}

function StarRating({ rating }) {
    return (
        <span className="mi-stars">
            {'★'.repeat(Math.round(rating))}{'☆'.repeat(5 - Math.round(rating))}
            <span className="mi-rating-val">{rating}</span>
        </span>
    );
}

/* ═══════════════════════════════════════════════════════
   Slot Card (Available)
═══════════════════════════════════════════════════════ */
function SlotCard({ slot, onBook, booked }) {
    const TypeIcon = TYPE_CONFIG[slot.type]?.icon || RiUserLine;
    const typeCls = TYPE_CONFIG[slot.type]?.cls || '';

    return (
        <div className={`mi-slot-card ${booked ? 'mi-slot-card--booked' : ''}`}>
            {/* Type badge */}
            <div className={`mi-type-badge ${typeCls}`}>
                <TypeIcon /> {slot.type}
            </div>

            {/* Interviewer */}
            <div className="mi-interviewer">
                <div className="mi-avatar" style={{ background: slot.avatarBg, color: slot.avatarFg }}>
                    {slot.avatar}
                </div>
                <div className="mi-int-info">
                    <span className="mi-int-name">{slot.interviewer}</span>
                    <span className="mi-int-role">{slot.role}</span>
                    <StarRating rating={slot.rating} />
                </div>
            </div>

            {/* Meta */}
            <div className="mi-meta">
                <span className="mi-meta-item">
                    <RiCalendarLine />
                    {formatDate(slot.date)}
                </span>
                <span className="mi-meta-item">
                    <RiTimeLine />
                    {slot.time} · {slot.duration}
                </span>
                <span className="mi-meta-item">
                    {slot.mode === 'Online' ? <RiVideoLine /> : <RiMapPinLine />}
                    {slot.mode}
                </span>
            </div>

            {/* Topics */}
            <div className="mi-topics">
                {slot.topics.map(t => <span key={t} className="mi-topic">{t}</span>)}
            </div>

            {/* Footer */}
            <div className="mi-slot-footer">
                <span className="mi-sessions"><RiMedalLine /> {slot.sessions} sessions</span>
                <button
                    className={`mi-book-btn ${booked ? 'mi-book-btn--booked' : ''}`}
                    onClick={() => onBook(slot)}
                    disabled={booked}
                >
                    {booked ? <><RiCheckboxCircleLine /> Booked</> : <><RiCalendarCheckLine /> Book Slot</>}
                </button>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   My Interview Row (Scheduled)
═══════════════════════════════════════════════════════ */
function InterviewRow({ interview, onCancel, onStatusChange }) {
    const TypeIcon = TYPE_CONFIG[interview.type]?.icon || RiUserLine;
    const stCfg = STATUS_CONFIG[interview.status] || {};

    return (
        <div className="mi-my-row">
            <div className="mi-my-left">
                <div className="mi-avatar mi-avatar--sm" style={{ background: interview.avatarBg, color: interview.avatarFg }}>
                    {interview.avatar}
                </div>
                <div>
                    <p className="mi-my-title">{interview.type} Interview</p>
                    <p className="mi-my-sub">{interview.interviewer} · {interview.role}</p>
                </div>
            </div>

            <div className="mi-my-meta">
                <span className="mi-meta-item mi-meta-item--sm"><RiCalendarLine />{formatDate(interview.date)}</span>
                <span className="mi-meta-item mi-meta-item--sm"><RiTimeLine />{interview.time}</span>
                <span className="mi-meta-item mi-meta-item--sm">
                    {interview.mode === 'Online' ? <RiVideoLine /> : <RiMapPinLine />}{interview.mode}
                </span>
            </div>

            <div className="mi-my-right">
                <span className={`mi-status-badge ${stCfg.cls}`}>{stCfg.label}</span>
                {interview.status === 'Scheduled' && (
                    <>
                        <button
                            className="mi-mark-done-btn"
                            onClick={() => onStatusChange(interview.id, 'Completed')}
                            title="Mark as completed"
                        >
                            <RiCheckboxCircleLine />
                        </button>
                        <button
                            className="mi-cancel-btn"
                            onClick={() => onCancel(interview.id)}
                            title="Cancel interview"
                        >
                            <RiCloseCircleLine /> Cancel
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════════════ */
const TYPES = ['All', 'Technical', 'HR', 'System Design', 'Group Discussion'];
const MODES = ['All', 'Online', 'Offline'];

export default function StudentMockInterviews() {
    const [available, setAvailable] = useState(SLOT_TEMPLATES);
    const [myInterviews, setMy] = useState([]);
    const [typeFilter, setType] = useState('All');
    const [modeFilter, setMode] = useState('All');
    const [tab, setTab] = useState('available'); // 'available' | 'scheduled'

    /* ── Book ── */
    const handleBook = (slot) => {
        // Remove from available
        setAvailable(prev => prev.filter(s => s.id !== slot.id));
        // Add to my interviews
        setMy(prev => [...prev, { ...slot, status: 'Scheduled', bookedAt: new Date().toISOString() }]);
    };

    /* ── Cancel ── */
    const handleCancel = (id) => {
        setMy(prev => prev.map(iv => iv.id === id ? { ...iv, status: 'Cancelled' } : iv));
        // Restore to available
        const slot = myInterviews.find(iv => iv.id === id);
        if (slot) setAvailable(prev => [...prev, SLOT_TEMPLATES.find(s => s.id === slot.id)].filter(Boolean));
    };

    /* ── Status change ── */
    const handleStatusChange = (id, status) => {
        setMy(prev => prev.map(iv => iv.id === id ? { ...iv, status } : iv));
    };

    /* ── Filter ── */
    const filtered = useMemo(() => available.filter(s => {
        if (typeFilter !== 'All' && s.type !== typeFilter) return false;
        if (modeFilter !== 'All' && s.mode !== modeFilter) return false;
        return true;
    }), [available, typeFilter, modeFilter]);

    /* ── Stats ── */
    const scheduled = myInterviews.filter(i => i.status === 'Scheduled').length;
    const completed = myInterviews.filter(i => i.status === 'Completed').length;
    const cancelled = myInterviews.filter(i => i.status === 'Cancelled').length;

    return (
        <DashboardLayout>
            <div className="mi-page">

                {/* ── Page Header ── */}
                <div className="mi-page-header">
                    <div>
                        <h1 className="mi-page-title">Mock Interviews</h1>
                        <p className="mi-page-sub">Book practice interview sessions with experienced professionals</p>
                    </div>
                </div>

                {/* ── Stat Cards ── */}
                <div className="mi-stats">
                    <div className="mi-stat mi-stat--total">
                        <RiCalendarLine className="mi-stat-icon" />
                        <div>
                            <span className="mi-stat-val">{available.length}</span>
                            <span className="mi-stat-lbl">Available</span>
                        </div>
                    </div>
                    <div className="mi-stat mi-stat--scheduled">
                        <RiCalendarCheckLine className="mi-stat-icon" />
                        <div>
                            <span className="mi-stat-val">{scheduled}</span>
                            <span className="mi-stat-lbl">Scheduled</span>
                        </div>
                    </div>
                    <div className="mi-stat mi-stat--completed">
                        <RiCheckboxCircleLine className="mi-stat-icon" />
                        <div>
                            <span className="mi-stat-val">{completed}</span>
                            <span className="mi-stat-lbl">Completed</span>
                        </div>
                    </div>
                    <div className="mi-stat mi-stat--cancelled">
                        <RiCloseCircleLine className="mi-stat-icon" />
                        <div>
                            <span className="mi-stat-val">{cancelled}</span>
                            <span className="mi-stat-lbl">Cancelled</span>
                        </div>
                    </div>
                </div>

                {/* ── Tabs ── */}
                <div className="mi-tabs">
                    <button
                        className={`mi-tab ${tab === 'available' ? 'mi-tab--active' : ''}`}
                        onClick={() => setTab('available')}
                    >
                        Available Slots
                        <span className="mi-tab-count">{available.length}</span>
                    </button>
                    <button
                        className={`mi-tab ${tab === 'scheduled' ? 'mi-tab--active' : ''}`}
                        onClick={() => setTab('scheduled')}
                    >
                        My Interviews
                        {myInterviews.length > 0 && (
                            <span className="mi-tab-count mi-tab-count--accent">{myInterviews.length}</span>
                        )}
                    </button>
                </div>

                {/* ═══ AVAILABLE SLOTS ═══ */}
                {tab === 'available' && (
                    <>
                        {/* Filters */}
                        <div className="mi-filters">
                            <div className="mi-filter-group">
                                <RiFilterLine className="mi-filter-icon" />
                                <span className="mi-filter-label">Type:</span>
                                {TYPES.map(t => (
                                    <button
                                        key={t}
                                        className={`mi-chip ${typeFilter === t ? 'mi-chip--active' : ''}`}
                                        onClick={() => setType(t)}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                            <div className="mi-filter-group">
                                <span className="mi-filter-label">Mode:</span>
                                {MODES.map(m => (
                                    <button
                                        key={m}
                                        className={`mi-chip ${modeFilter === m ? 'mi-chip--active' : ''}`}
                                        onClick={() => setMode(m)}
                                    >
                                        {m === 'Online' ? <RiVideoLine /> : m === 'Offline' ? <RiMapPinLine /> : null}
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filtered.length === 0 ? (
                            <div className="mi-empty">
                                <RiCalendarLine className="mi-empty-icon" />
                                <p className="mi-empty-title">No slots available</p>
                                <p className="mi-empty-sub">Try changing filters or check back later.</p>
                            </div>
                        ) : (
                            <div className="mi-slots-grid">
                                {filtered.map(slot => (
                                    <SlotCard
                                        key={slot.id}
                                        slot={slot}
                                        onBook={handleBook}
                                        booked={false}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* ═══ MY INTERVIEWS ═══ */}
                {tab === 'scheduled' && (
                    <>
                        {myInterviews.length === 0 ? (
                            <div className="mi-empty">
                                <RiBrainLine className="mi-empty-icon" />
                                <p className="mi-empty-title">No interviews booked yet</p>
                                <p className="mi-empty-sub">Browse available slots and book your first mock interview.</p>
                                <button className="btn-primary" onClick={() => setTab('available')}>Browse Slots</button>
                            </div>
                        ) : (
                            <div className="mi-my-list">
                                <div className="mi-my-header-row">
                                    <span>Interview</span>
                                    <span>Schedule</span>
                                    <span>Actions</span>
                                </div>
                                {myInterviews.map(iv => (
                                    <InterviewRow
                                        key={iv.id}
                                        interview={iv}
                                        onCancel={handleCancel}
                                        onStatusChange={handleStatusChange}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}

            </div>
        </DashboardLayout>
    );
}
