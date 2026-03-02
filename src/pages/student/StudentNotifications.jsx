import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    RiBellLine,
    RiDeleteBin6Line,
    RiCheckboxCircleLine,
    RiFilterLine,
    RiInformationLine,
    RiAlertLine,
    RiCloseCircleLine,
    RiTimeLine,
    RiArrowUpDownLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useNotifications } from '../../context/NotificationsContext';
import './StudentNotifications.css';

/* ── Time helper ── */
function timeAgo(isoStr) {
    const now = Date.now();
    const diff = now - new Date(isoStr).getTime();
    const s = Math.round(diff / 1000);
    if (s < 60) return 'just now';
    const m = Math.round(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.round(m / 60);
    if (h < 24) return `${h}h ago`;
    const d = Math.round(h / 24);
    if (d < 7) return `${d}d ago`;
    return new Date(isoStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

/* ── Type display config ── */
const TYPE_CFG = {
    info: { cls: 'nt--info', icon: RiInformationLine, label: 'Info' },
    success: { cls: 'nt--success', icon: RiCheckboxCircleLine, label: 'Success' },
    warning: { cls: 'nt--warning', icon: RiAlertLine, label: 'Warning' },
    error: { cls: 'nt--error', icon: RiCloseCircleLine, label: 'Error' },
};

const TYPES = ['All', 'info', 'success', 'warning', 'error'];

/* ── Single notification card ── */
function NotifCard({ notif, onRead, onDelete }) {
    const cfg = TYPE_CFG[notif.type] || TYPE_CFG.info;
    const Icon = cfg.icon;

    return (
        <div
            className={`nt-card ${cfg.cls} ${notif.read ? 'nt-card--read' : ''}`}
            onClick={() => !notif.read && onRead(notif.id)}
            role="listitem"
        >
            <div className={`nt-type-icon ${cfg.cls}-icon`}><Icon /></div>

            <div className="nt-body">
                <div className="nt-head-row">
                    <span className="nt-title">{notif.title}</span>
                    {!notif.read && <span className="nt-unread-dot" />}
                </div>
                <p className="nt-msg">{notif.message}</p>
                <div className="nt-foot">
                    <span className="nt-time"><RiTimeLine /> {timeAgo(notif.time)}</span>
                    <span className={`nt-type-badge ${cfg.cls}-badge`}>{cfg.label}</span>
                </div>
            </div>

            <div className="nt-actions">
                {!notif.read && (
                    <button
                        className="nt-act-btn nt-act-btn--read"
                        title="Mark as read"
                        onClick={e => { e.stopPropagation(); onRead(notif.id); }}
                    >
                        <RiCheckboxCircleLine />
                    </button>
                )}
                <button
                    className="nt-act-btn nt-act-btn--del"
                    title="Delete"
                    onClick={e => { e.stopPropagation(); onDelete(notif.id); }}
                >
                    <RiDeleteBin6Line />
                </button>
            </div>
        </div>
    );
}

/* ── Stats row ── */
function StatsBar({ notifications }) {
    const total = notifications.length;
    const unread = notifications.filter(n => !n.read).length;
    const success = notifications.filter(n => n.type === 'success').length;
    const errors = notifications.filter(n => n.type === 'error').length;
    const warn = notifications.filter(n => n.type === 'warning').length;
    return (
        <div className="nt-stats">
            {[
                { val: total, lbl: 'Total', cls: 'ns--total' },
                { val: unread, lbl: 'Unread', cls: 'ns--unread' },
                { val: success, lbl: 'Success', cls: 'ns--success' },
                { val: warn, lbl: 'Warnings', cls: 'ns--warn' },
                { val: errors, lbl: 'Errors', cls: 'ns--error' },
            ].map(s => (
                <div key={s.lbl} className={`ns-card ${s.cls}`}>
                    <span className="ns-val">{s.val}</span>
                    <span className="ns-lbl">{s.lbl}</span>
                </div>
            ))}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════════════ */
export default function StudentNotifications() {
    const { notifications, unreadCount, markRead, markAllRead, deleteNotification, clearAll } = useNotifications();
    const navigate = useNavigate();

    const [typeFilter, setType] = useState('All');
    const [sortDesc, setSort] = useState(true);  // newest first

    const filtered = useMemo(() => {
        let list = typeFilter === 'All' ? notifications : notifications.filter(n => n.type === typeFilter);
        return [...list].sort((a, b) => {
            const diff = new Date(b.time) - new Date(a.time);
            return sortDesc ? diff : -diff;
        });
    }, [notifications, typeFilter, sortDesc]);

    return (
        <DashboardLayout>
            <div className="nt-page">

                {/* ── Page header ── */}
                <div className="nt-page-hdr">
                    <div>
                        <h1 className="nt-page-title">
                            Notifications
                            {unreadCount > 0 && <span className="nt-page-badge">{unreadCount} unread</span>}
                        </h1>
                        <p className="nt-page-sub">Stay updated with your placement journey</p>
                    </div>
                    <div className="nt-page-actions">
                        {unreadCount > 0 && (
                            <button className="nt-btn nt-btn--outline" onClick={markAllRead}>
                                <RiCheckboxCircleLine /> Mark all read
                            </button>
                        )}
                        {notifications.length > 0 && (
                            <button className="nt-btn nt-btn--danger" onClick={clearAll}>
                                <RiDeleteBin6Line /> Clear all
                            </button>
                        )}
                    </div>
                </div>

                {/* ── Stats ── */}
                <StatsBar notifications={notifications} />

                {/* ── Filter + sort toolbar ── */}
                <div className="nt-toolbar">
                    <div className="nt-filter-group">
                        <RiFilterLine className="nt-filter-icon" />
                        {TYPES.map(t => (
                            <button
                                key={t}
                                className={`nt-chip ${typeFilter === t ? 'nt-chip--active' : ''} ${t !== 'All' ? `nt-chip--${t}` : ''}`}
                                onClick={() => setType(t)}
                            >
                                {t.charAt(0).toUpperCase() + t.slice(1)}
                            </button>
                        ))}
                    </div>
                    <button
                        className="nt-sort-btn"
                        onClick={() => setSort(s => !s)}
                        title={sortDesc ? 'Sorted: Newest first' : 'Sorted: Oldest first'}
                    >
                        <RiArrowUpDownLine />
                        {sortDesc ? 'Newest first' : 'Oldest first'}
                    </button>
                </div>

                {/* ── List ── */}
                {filtered.length === 0 ? (
                    <div className="nt-empty">
                        <RiBellLine className="nt-empty-icon" />
                        <p className="nt-empty-title">No notifications</p>
                        <p className="nt-empty-sub">
                            {typeFilter !== 'All' ? `No ${typeFilter} notifications found.` : 'You\'re all caught up!'}
                        </p>
                    </div>
                ) : (
                    <div className="nt-list" role="list">
                        {filtered.map(n => (
                            <NotifCard
                                key={n.id}
                                notif={n}
                                onRead={markRead}
                                onDelete={deleteNotification}
                            />
                        ))}
                    </div>
                )}

            </div>
        </DashboardLayout>
    );
}
