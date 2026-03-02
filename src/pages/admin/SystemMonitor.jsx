import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    ResponsiveContainer, LineChart, Line, AreaChart, Area,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import {
    RiServerLine, RiTimerLine, RiGroupLine, RiCpuLine,
    RiDatabase2Line, RiAlertLine, RiCheckboxCircleLine,
    RiErrorWarningLine, RiInformationLine, RiFilterLine,
    RiCloseLine, RiRefreshLine, RiWifiLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './SystemMonitor.css';

/* ═══════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════ */
const now = () => new Date();
const fmtTime = d => d.toLocaleTimeString('en-US', { hour12: false });
const fmtLabel = d => d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
function jitter(base, range) { return clamp(base + (Math.random() - 0.5) * 2 * range, 0, 100); }
function jitterMs(base, range) { return clamp(base + (Math.random() - 0.5) * 2 * range, 40, 500); }
function jitterUsers(base, range) { return Math.max(0, base + Math.floor((Math.random() - 0.5) * 2 * range)); }

/* Seed 30 historical ticks */
function seedHistory() {
    const hist = [];
    let cpu = 45, mem = 60, api = 120, users = 38;
    for (let i = 29; i >= 0; i--) {
        const ts = new Date(Date.now() - i * 2000);
        cpu = jitter(cpu, 8);
        mem = jitter(mem, 5);
        api = jitterMs(api, 30);
        users = jitterUsers(users, 4);
        hist.push({ label: fmtLabel(ts), cpu: +cpu.toFixed(1), mem: +mem.toFixed(1), api: +api.toFixed(0), users });
    }
    return hist;
}

/* Seed initial logs */
let logId = 100;
const INIT_LOGS = [
    { id: logId++, ts: new Date(Date.now() - 150000), type: 'Info', msg: 'System started successfully' },
    { id: logId++, ts: new Date(Date.now() - 120000), type: 'Info', msg: 'Database connection established' },
    { id: logId++, ts: new Date(Date.now() - 90000), type: 'Info', msg: 'Job scheduler initialized' },
    { id: logId++, ts: new Date(Date.now() - 60000), type: 'Warning', msg: 'CPU spike detected: 78%' },
    { id: logId++, ts: new Date(Date.now() - 45000), type: 'Info', msg: 'API rate limiter active' },
    { id: logId++, ts: new Date(Date.now() - 30000), type: 'Error', msg: 'Failed request: GET /api/v1/data (503)' },
    { id: logId++, ts: new Date(Date.now() - 20000), type: 'Warning', msg: 'Memory usage above 70%' },
    { id: logId++, ts: new Date(Date.now() - 10000), type: 'Info', msg: 'User session cleanup completed' },
];

/* Mock log event pool */
const LOG_POOL = [
    { type: 'Info', msg: 'Health check passed' },
    { type: 'Info', msg: 'Cache refreshed successfully' },
    { type: 'Info', msg: 'User session started' },
    { type: 'Info', msg: 'Scheduled job executed: email digest' },
    { type: 'Info', msg: 'API key rotated for service worker' },
    { type: 'Warning', msg: 'High API response time detected (>250ms)' },
    { type: 'Warning', msg: 'Memory usage approaching threshold' },
    { type: 'Warning', msg: 'Slow DB query detected (>100ms)' },
    { type: 'Warning', msg: 'CPU usage elevated: above 80%' },
    { type: 'Error', msg: 'Unhandled exception in /api/reports' },
    { type: 'Error', msg: 'DB pool timeout — retrying connection' },
    { type: 'Error', msg: 'Failed build: out of memory during compile' },
];

const CPU_THRESHOLD = 80;
const MEM_THRESHOLD = 85;

/* ─── Custom tooltip ─── */
function ChartTip({ active, payload, label }) {
    if (!active || !payload?.length) return null;
    return (
        <div className="sm-tooltip">
            <p className="sm-tooltip-lbl">{label}</p>
            {payload.map((p, i) => (
                <p key={i} style={{ color: p.color }}>{p.name}: <strong>{p.value}{p.name === 'API (ms)' ? '' : p.name === 'Users' ? '' : '%'}</strong></p>
            ))}
        </div>
    );
}

/* ─── Health card ─── */
function HealthCard({ icon: Icon, label, value, unit = '', sub, status, trend }) {
    const statusCls = { online: 'sm-card--online', degraded: 'sm-card--degraded', offline: 'sm-card--offline', normal: 'sm-card--normal', warn: 'sm-card--warn', critical: 'sm-card--critical' };
    return (
        <div className={`sm-card ${statusCls[status] || ''}`}>
            <div className="sm-card-hdr">
                <div className="sm-card-icon"><Icon /></div>
                <div className={`sm-card-status-dot sm-dot--${status}`} />
            </div>
            <p className="sm-card-val">{value}<span className="sm-card-unit">{unit}</span></p>
            <p className="sm-card-lbl">{label}</p>
            {sub && <p className="sm-card-sub">{sub}</p>}
        </div>
    );
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function SystemMonitor() {
    const [history, setHistory] = useState(seedHistory);
    const [logs, setLogs] = useState(INIT_LOGS);
    const [logFilter, setLF] = useState('All');
    const [alerts, setAlerts] = useState([]);
    const [tick, setTick] = useState(0);
    const logsEndRef = useRef(null);

    /* Latest metric from history tail */
    const latest = history[history.length - 1] || {};

    /* Derive server status */
    const apiStatus = latest.api > 300 ? 'degraded' : 'online';
    const cpuStatus = latest.cpu >= CPU_THRESHOLD ? 'critical' : latest.cpu >= 65 ? 'warn' : 'normal';
    const memStatus = latest.mem >= MEM_THRESHOLD ? 'critical' : latest.mem >= 70 ? 'warn' : 'normal';
    const dbStatus = latest.api > 350 ? 'degraded' : 'online';

    /* ── Real-time simulation ── */
    useEffect(() => {
        const interval = setInterval(() => {
            setHistory(prev => {
                const last = prev[prev.length - 1];
                const cpu = +jitter(last.cpu, 8).toFixed(1);
                const mem = +jitter(last.mem, 5).toFixed(1);
                const api = +jitterMs(last.api, 30).toFixed(0);
                const users = jitterUsers(last.users, 4);
                const ts = now();
                return [...prev.slice(-59), { label: fmtLabel(ts), cpu, mem, api, users }];
            });

            /* Occasionally add a log entry */
            if (Math.random() < 0.45) {
                const entry = LOG_POOL[Math.floor(Math.random() * LOG_POOL.length)];
                setLogs(prev => [...prev.slice(-99), { id: logId++, ts: now(), type: entry.type, msg: entry.msg }]);
            }

            setTick(t => t + 1);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    /* ── Alert detection ── */
    useEffect(() => {
        const newAlerts = [];
        if (latest.cpu >= CPU_THRESHOLD)
            newAlerts.push({ id: 'cpu', type: 'critical', msg: `CPU usage critical: ${latest.cpu}% (threshold: ${CPU_THRESHOLD}%)` });
        else if (latest.cpu >= 65)
            newAlerts.push({ id: 'cpu', type: 'warn', msg: `CPU elevated: ${latest.cpu}%` });
        if (latest.mem >= MEM_THRESHOLD)
            newAlerts.push({ id: 'mem', type: 'critical', msg: `Memory usage critical: ${latest.mem}% (threshold: ${MEM_THRESHOLD}%)` });
        else if (latest.mem >= 70)
            newAlerts.push({ id: 'mem', type: 'warn', msg: `Memory elevated: ${latest.mem}%` });
        if (latest.api > 300)
            newAlerts.push({ id: 'api', type: 'warn', msg: `API response time high: ${latest.api}ms` });
        setAlerts(newAlerts);
    }, [latest.cpu, latest.mem, latest.api]);

    /* Auto-scroll logs */
    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs.length]);

    const filteredLogs = logFilter === 'All' ? logs : logs.filter(l => l.type === logFilter);
    const logCounts = { Info: logs.filter(l => l.type === 'Info').length, Warning: logs.filter(l => l.type === 'Warning').length, Error: logs.filter(l => l.type === 'Error').length };

    /* Chart slice: last 20 ticks */
    const chartData = history.slice(-20);

    const LOG_ICON = { Info: RiInformationLine, Warning: RiErrorWarningLine, Error: RiAlertLine };
    const LOG_CLS = { Info: 'sm-log--info', Warning: 'sm-log--warn', Error: 'sm-log--err' };

    return (
        <DashboardLayout>
            <div className="sm-page">

                {/* ── Header ── */}
                <div className="sm-page-hdr">
                    <div className="sm-hdr-left">
                        <div className="sm-hdr-icon"><RiServerLine /></div>
                        <div>
                            <h1 className="sm-page-title">System Monitor</h1>
                            <p className="sm-page-sub">Real-time platform health &amp; performance</p>
                        </div>
                    </div>
                    <div className="sm-hdr-right">
                        <div className="sm-live-badge"><span className="sm-live-dot" />LIVE</div>
                        <p className="sm-last-update">Updated {tick > 0 ? 'just now' : 'on load'}</p>
                    </div>
                </div>

                {/* ── Alerts Banner ── */}
                {alerts.length > 0 && (
                    <div className="sm-alerts">
                        {alerts.map(a => (
                            <div key={a.id} className={`sm-alert sm-alert--${a.type}`}>
                                <RiAlertLine />
                                <span>{a.msg}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* ── Health Cards ── */}
                <div className="sm-health-grid">
                    <HealthCard icon={RiServerLine} label="Server Status" value="Online" status={apiStatus} sub={`API: ${latest.api}ms`} />
                    <HealthCard icon={RiTimerLine} label="API Response Time" value={latest.api} unit="ms" status={latest.api > 300 ? 'degraded' : latest.api > 200 ? 'warn' : 'online'} sub={latest.api > 300 ? 'High latency' : latest.api > 200 ? 'Slightly slow' : 'Healthy'} />
                    <HealthCard icon={RiGroupLine} label="Active Users" value={latest.users} status="online" sub="Currently online" />
                    <HealthCard icon={RiCpuLine} label="CPU Usage" value={latest.cpu} unit="%" status={cpuStatus} sub={`${cpuStatus === 'critical' ? '⚠ Critical' : cpuStatus === 'warn' ? '↑ Elevated' : 'Normal'}`} />
                    <HealthCard icon={RiWifiLine} label="Memory Usage" value={latest.mem} unit="%" status={memStatus} sub={`${memStatus === 'critical' ? '⚠ Critical' : memStatus === 'warn' ? '↑ Elevated' : 'Normal'}`} />
                    <HealthCard icon={RiDatabase2Line} label="Database Status" value={dbStatus === 'online' ? 'Online' : 'Degraded'} status={dbStatus} sub="PostgreSQL / Primary" />
                </div>

                {/* ── Charts ── */}
                <div className="sm-charts-grid">

                    {/* API Response Time */}
                    <div className="sm-chart-card">
                        <p className="sm-chart-title">API Response Time</p>
                        <p className="sm-chart-sub">Last 20 ticks (ms)</p>
                        <ResponsiveContainer width="100%" height={180}>
                            <LineChart data={chartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" />
                                <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#6B7280' }} interval={4} />
                                <YAxis tick={{ fontSize: 9, fill: '#6B7280' }} />
                                <Tooltip content={<ChartTip />} />
                                <Line type="monotone" dataKey="api" name="API (ms)" stroke="#F59E0B" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Active Users */}
                    <div className="sm-chart-card">
                        <p className="sm-chart-title">Active Users</p>
                        <p className="sm-chart-sub">Sessions in last 20 ticks</p>
                        <ResponsiveContainer width="100%" height={180}>
                            <AreaChart data={chartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" />
                                <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#6B7280' }} interval={4} />
                                <YAxis tick={{ fontSize: 9, fill: '#6B7280' }} />
                                <Tooltip content={<ChartTip />} />
                                <Area type="monotone" dataKey="users" name="Users" stroke="#3B82F6" strokeWidth={2} fill="url(#userGrad)" dot={false} activeDot={{ r: 4 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* CPU & Memory */}
                    <div className="sm-chart-card sm-chart-card--wide">
                        <p className="sm-chart-title">CPU &amp; Memory Usage</p>
                        <p className="sm-chart-sub">% utilisation — last 20 ticks</p>
                        <ResponsiveContainer width="100%" height={180}>
                            <LineChart data={chartData} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" />
                                <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#6B7280' }} interval={4} />
                                <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#6B7280' }} />
                                <Tooltip content={<ChartTip />} />
                                <Legend wrapperStyle={{ fontSize: 10, color: '#9CA3AF' }} />
                                {/* CPU threshold line */}
                                <Line type="monotone" dataKey="cpu" name="CPU %" stroke="#EF4444" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                                <Line type="monotone" dataKey="mem" name="Mem %" stroke="#8B5CF6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* ── Bottom row: Logs + Alert History ── */}
                <div className="sm-bottom-row">

                    {/* Logs Panel */}
                    <div className="sm-panel sm-logs-panel">
                        <div className="sm-panel-hdr">
                            <p className="sm-panel-title">System Logs</p>
                            <div className="sm-log-filters">
                                {['All', 'Info', 'Warning', 'Error'].map(f => (
                                    <button
                                        key={f}
                                        className={`sm-log-pill ${logFilter === f ? 'sm-log-pill--on' : ''} ${f === 'Info' ? 'sm-log-pill--info' : f === 'Warning' ? 'sm-log-pill--warn' : f === 'Error' ? 'sm-log-pill--err' : ''}`}
                                        onClick={() => setLF(f)}
                                    >
                                        {f}
                                        <span className="sm-log-count">
                                            {f === 'All' ? logs.length : logCounts[f]}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="sm-logs-body">
                            {filteredLogs.slice().reverse().map(l => {
                                const Icon = LOG_ICON[l.type];
                                return (
                                    <div key={l.id} className={`sm-log-row ${LOG_CLS[l.type]}`}>
                                        <Icon className="sm-log-icon" />
                                        <div className="sm-log-content">
                                            <span className="sm-log-msg">{l.msg}</span>
                                            <span className="sm-log-ts">{fmtTime(l.ts)}</span>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={logsEndRef} />
                        </div>
                    </div>

                    {/* Alerts / Thresholds Panel */}
                    <div className="sm-panel sm-alerts-panel">
                        <div className="sm-panel-hdr">
                            <p className="sm-panel-title">Alert Thresholds</p>
                        </div>

                        <div className="sm-threshold-list">
                            {[
                                { label: 'CPU Usage', val: latest.cpu, threshold: CPU_THRESHOLD, unit: '%', color: '#EF4444' },
                                { label: 'Memory Usage', val: latest.mem, threshold: MEM_THRESHOLD, unit: '%', color: '#8B5CF6' },
                                { label: 'API Response Time', val: latest.api, threshold: 300, unit: 'ms', color: '#F59E0B' },
                            ].map(t => {
                                const pct = Math.min(100, (t.val / (t.unit === 'ms' ? 500 : 100)) * 100);
                                const over = t.val >= t.threshold;
                                return (
                                    <div key={t.label} className="sm-threshold">
                                        <div className="sm-threshold-hdr">
                                            <span className="sm-threshold-lbl">{t.label}</span>
                                            <span className={`sm-threshold-val ${over ? 'sm-threshold-val--over' : ''}`}>{t.val}{t.unit}</span>
                                        </div>
                                        <div className="sm-threshold-bar">
                                            <div className="sm-threshold-fill" style={{ width: `${pct}%`, background: t.color, opacity: over ? 1 : 0.7 }} />
                                            {/* Threshold marker */}
                                            <div className="sm-threshold-marker" style={{ left: `${(t.threshold / (t.unit === 'ms' ? 500 : 100)) * 100}%` }} />
                                        </div>
                                        <div className="sm-threshold-meta">
                                            <span className="sm-threshold-help">Threshold: {t.threshold}{t.unit}</span>
                                            {over && <span className="sm-threshold-alert">⚠ EXCEEDED</span>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Active alert badges */}
                        <div className="sm-active-alerts">
                            <p className="sm-aa-title">Active Alerts ({alerts.length})</p>
                            {alerts.length === 0
                                ? <div className="sm-aa-ok"><RiCheckboxCircleLine /> All systems normal</div>
                                : alerts.map(a => (
                                    <div key={a.id} className={`sm-aa-item sm-aa--${a.type}`}>
                                        <RiAlertLine />{a.msg}
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
