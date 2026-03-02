import React, { useState, useRef, useCallback } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import {
    RiUploadCloud2Line,
    RiFilePdf2Line,
    RiFileWord2Line,
    RiDeleteBinLine,
    RiRefreshLine,
    RiCheckboxCircleLine,
    RiErrorWarningLine,
    RiCalendarLine,
    RiBarChartLine,
    RiMedalLine,
    RiEyeLine,
    RiDownloadLine,
    RiFileTextLine,
} from 'react-icons/ri';
import './StudentResume.css';

/* ── Constants ── */
const ACCEPTED_TYPES = {
    'application/pdf': { ext: 'PDF', icon: RiFilePdf2Line, color: '#EF4444', bg: '#FEF2F2' },
    'application/msword': { ext: 'DOC', icon: RiFileWord2Line, color: '#2563EB', bg: '#EFF6FF' },
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        { ext: 'DOCX', icon: RiFileWord2Line, color: '#2563EB', bg: '#EFF6FF' },
};
const MAX_SIZE_MB = 5;
const MAX_SIZE_B = MAX_SIZE_MB * 1024 * 1024;

/* ── Helpers ── */
const formatBytes = (b) => {
    if (b < 1024) return `${b} B`;
    if (b < 1024 ** 2) return `${(b / 1024).toFixed(1)} KB`;
    return `${(b / 1024 ** 2).toFixed(2)} MB`;
};

const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

/* ── Completeness mock data ── */
const COMPLETENESS_SECTIONS = [
    { label: 'Personal Info', done: true },
    { label: 'Education', done: true },
    { label: 'Work Experience', done: false },
    { label: 'Skills', done: true },
    { label: 'Projects', done: true },
    { label: 'Certifications', done: false },
];

/* ═══════════════════════════════════════
   StudentResume Page
═══════════════════════════════════════ */
export default function StudentResume() {
    const [file, setFile] = useState(null);   // { name, size, type, uploadedAt }
    const [dragOver, setDragOver] = useState(false);
    const [status, setStatus] = useState(null);   // null | 'success' | { error: string }
    const [replacing, setReplacing] = useState(false);

    const inputRef = useRef(null);

    /* ── Validate & store file ── */
    const processFile = useCallback((f) => {
        if (!f) return;

        if (!ACCEPTED_TYPES[f.type]) {
            setStatus({ error: `"${f.name}" is not supported. Please upload a PDF, DOC, or DOCX file.` });
            return;
        }
        if (f.size > MAX_SIZE_B) {
            setStatus({ error: `File is too large (${formatBytes(f.size)}). Maximum allowed size is ${MAX_SIZE_MB} MB.` });
            return;
        }

        setFile({ name: f.name, size: f.size, type: f.type, uploadedAt: Date.now() });
        setStatus('success');
        setReplacing(false);

        // Auto-dismiss success banner after 4 s
        setTimeout(() => setStatus(prev => prev === 'success' ? null : prev), 4000);
    }, []);

    /* ── Drag handlers ── */
    const onDragOver = (e) => { e.preventDefault(); setDragOver(true); };
    const onDragLeave = (e) => { e.preventDefault(); setDragOver(false); };
    const onDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = e.dataTransfer.files[0];
        processFile(dropped);
    };

    /* ── Input change ── */
    const onFileInput = (e) => processFile(e.target.files[0]);

    /* ── Actions ── */
    const handleDelete = () => { setFile(null); setStatus(null); };
    const handleReplace = () => { setReplacing(true); inputRef.current?.click(); };

    /* ── Derived values ── */
    const FileIcon = file ? ACCEPTED_TYPES[file.type]?.icon ?? RiFileTextLine : null;
    const fileColor = file ? ACCEPTED_TYPES[file.type]?.color ?? '#6B7280' : null;
    const fileBg = file ? ACCEPTED_TYPES[file.type]?.bg ?? '#F9FAFB' : null;
    const fileExt = file ? ACCEPTED_TYPES[file.type]?.ext ?? 'FILE' : null;

    const doneSections = COMPLETENESS_SECTIONS.filter(s => s.done).length;
    const completeness = Math.round((doneSections / COMPLETENESS_SECTIONS.length) * 100);

    const showUploadZone = !file || replacing;

    return (
        <DashboardLayout>
            <div className="ru-page">

                {/* ── Page Header ── */}
                <div className="ru-page-header">
                    <div>
                        <h1 className="ru-page-title">Resume</h1>
                        <p className="ru-page-sub">Upload and manage your resume. Recruiters will see this when you apply.</p>
                    </div>
                </div>

                {/* ── Status Banners ── */}
                {status === 'success' && (
                    <div className="ru-banner ru-banner--success" role="alert">
                        <RiCheckboxCircleLine className="ru-banner-icon" />
                        Resume uploaded successfully! Your profile has been updated.
                    </div>
                )}
                {status?.error && (
                    <div className="ru-banner ru-banner--error" role="alert">
                        <RiErrorWarningLine className="ru-banner-icon" />
                        {status.error}
                    </div>
                )}

                <div className="ru-grid">

                    {/* ══════════════════════════════
              LEFT COLUMN
          ══════════════════════════════ */}
                    <div className="ru-left">

                        {/* ── Upload Zone ── */}
                        {showUploadZone && (
                            <div className="ru-card">
                                <h2 className="ru-card-title">
                                    {replacing ? 'Replace Resume' : 'Upload Resume'}
                                </h2>
                                <p className="ru-card-sub">
                                    Accepted formats: PDF, DOC, DOCX &nbsp;·&nbsp; Max {MAX_SIZE_MB} MB
                                </p>

                                <div
                                    className={`ru-dropzone ${dragOver ? 'ru-dropzone--active' : ''}`}
                                    onDragOver={onDragOver}
                                    onDragLeave={onDragLeave}
                                    onDrop={onDrop}
                                    onClick={() => inputRef.current?.click()}
                                    role="button"
                                    tabIndex={0}
                                    aria-label="Upload resume file"
                                    onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
                                >
                                    <input
                                        ref={inputRef}
                                        type="file"
                                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                        className="ru-file-input"
                                        onChange={onFileInput}
                                    />

                                    <div className={`ru-dropzone-icon-wrap ${dragOver ? 'ru-dropzone-icon-wrap--active' : ''}`}>
                                        <RiUploadCloud2Line className="ru-dropzone-icon" />
                                    </div>

                                    <p className="ru-dropzone-heading">
                                        {dragOver ? 'Drop your resume here' : 'Drag & drop your resume here'}
                                    </p>
                                    <p className="ru-dropzone-sub">or</p>
                                    <button
                                        type="button"
                                        className="btn-primary ru-browse-btn"
                                        onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
                                    >
                                        Browse File
                                    </button>

                                    <p className="ru-dropzone-note">PDF, DOC, DOCX — up to {MAX_SIZE_MB} MB</p>
                                </div>

                                {replacing && (
                                    <button
                                        type="button"
                                        className="btn-secondary ru-cancel-btn"
                                        onClick={() => { setReplacing(false); setStatus(null); }}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        )}

                        {/* ── File Preview Card ── */}
                        {file && !replacing && (
                            <div className="ru-card ru-file-card">
                                <h2 className="ru-card-title">Uploaded Resume</h2>

                                <div className="ru-file-preview">
                                    {/* File type icon */}
                                    <div className="ru-file-icon-wrap" style={{ background: fileBg, color: fileColor }}>
                                        {FileIcon && <FileIcon className="ru-file-icon" />}
                                        <span className="ru-file-ext-badge" style={{ background: fileColor }}>{fileExt}</span>
                                    </div>

                                    {/* File info */}
                                    <div className="ru-file-info">
                                        <p className="ru-file-name" title={file.name}>{file.name}</p>
                                        <p className="ru-file-meta">
                                            <span>{formatBytes(file.size)}</span>
                                            <span className="ru-dot">·</span>
                                            <span>Uploaded {formatDate(file.uploadedAt)}</span>
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="ru-file-actions">
                                    <button className="ru-action-btn ru-action-btn--view" type="button">
                                        <RiEyeLine /> Preview
                                    </button>
                                    <button className="ru-action-btn ru-action-btn--download" type="button">
                                        <RiDownloadLine /> Download
                                    </button>
                                    <button className="ru-action-btn ru-action-btn--replace" type="button" onClick={handleReplace}>
                                        <RiRefreshLine /> Replace
                                    </button>
                                    <button className="ru-action-btn ru-action-btn--delete" type="button" onClick={handleDelete}>
                                        <RiDeleteBinLine /> Delete
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* ── Tips card ── */}
                        <div className="ru-card ru-tips-card">
                            <h3 className="ru-tips-title">📄 Resume Tips</h3>
                            <ul className="ru-tips-list">
                                {[
                                    'Keep your resume to 1–2 pages.',
                                    'Use action verbs: built, designed, led, reduced…',
                                    'Quantify achievements with numbers.',
                                    'Tailor it for each job description.',
                                    'Proofread carefully before uploading.',
                                ].map(tip => (
                                    <li key={tip} className="ru-tips-item">
                                        <RiCheckboxCircleLine className="ru-tips-icon" />
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* ══════════════════════════════
              RIGHT COLUMN — Overview
          ══════════════════════════════ */}
                    <div className="ru-right">

                        {/* Resume Status */}
                        <div className="ru-card">
                            <div className="ru-overview-header">
                                <h2 className="ru-card-title">Resume Status</h2>
                                <span className={`ru-status-badge ${file ? 'ru-status-badge--uploaded' : 'ru-status-badge--missing'}`}>
                                    {file ? 'Uploaded' : 'Not Uploaded'}
                                </span>
                            </div>

                            <div className="ru-meta-list">
                                <div className="ru-meta-item">
                                    <div className="ru-meta-icon-wrap">
                                        <RiFileTextLine />
                                    </div>
                                    <div>
                                        <p className="ru-meta-label">File Name</p>
                                        <p className="ru-meta-value ru-meta-filename">{file ? file.name : '—'}</p>
                                    </div>
                                </div>
                                <div className="ru-meta-item">
                                    <div className="ru-meta-icon-wrap">
                                        <RiCalendarLine />
                                    </div>
                                    <div>
                                        <p className="ru-meta-label">Upload Date</p>
                                        <p className="ru-meta-value">{file ? formatDate(file.uploadedAt) : '—'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Completeness */}
                        <div className="ru-card">
                            <div className="ru-overview-header">
                                <h2 className="ru-card-title">Profile Completeness</h2>
                                <span className="ru-completeness-pct">{completeness}%</span>
                            </div>

                            {/* Progress ring */}
                            <div className="ru-ring-wrap">
                                <svg className="ru-ring" viewBox="0 0 100 100">
                                    <circle className="ru-ring-track" cx="50" cy="50" r="40" />
                                    <circle
                                        className="ru-ring-fill"
                                        cx="50" cy="50" r="40"
                                        strokeDasharray={`${2 * Math.PI * 40}`}
                                        strokeDashoffset={`${2 * Math.PI * 40 * (1 - completeness / 100)}`}
                                    />
                                </svg>
                                <div className="ru-ring-label">
                                    <span className="ru-ring-value">{completeness}%</span>
                                    <span className="ru-ring-sub">Complete</span>
                                </div>
                            </div>

                            {/* Section checklist */}
                            <div className="ru-section-list">
                                {COMPLETENESS_SECTIONS.map(({ label, done }) => (
                                    <div key={label} className="ru-section-item">
                                        <span className={`ru-section-dot ${done ? 'ru-section-dot--done' : ''}`} />
                                        <span className={`ru-section-label ${done ? '' : 'ru-section-label--pending'}`}>{label}</span>
                                        {done
                                            ? <RiCheckboxCircleLine className="ru-section-check" />
                                            : <span className="ru-section-todo">To do</span>
                                        }
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ATS / Ranking Score */}
                        <div className="ru-card ru-score-card">
                            <div className="ru-overview-header">
                                <h2 className="ru-card-title">Resume Score</h2>
                                <div className="ru-score-badge">
                                    <RiMedalLine /> ATS
                                </div>
                            </div>

                            <div className="ru-score-gauge-wrap">
                                <div className="ru-score-gauge">
                                    <div
                                        className="ru-score-gauge-fill"
                                        style={{ width: file ? '0%' : '0%' }}
                                    />
                                </div>
                                <div className="ru-score-labels">
                                    <span>0</span>
                                    <span>100</span>
                                </div>
                            </div>

                            <p className="ru-score-value">{file ? '—' : '0'}<span className="ru-score-max"> / 100</span></p>
                            <p className="ru-score-hint">
                                {file
                                    ? 'ATS analysis will be available soon after our system processes your resume.'
                                    : 'Upload your resume to get an ATS compatibility score.'}
                            </p>

                            <div className="ru-score-metrics">
                                {[
                                    { label: 'Keywords Match', value: file ? '—' : '0%' },
                                    { label: 'Format Score', value: file ? '—' : '0%' },
                                    { label: 'Readability', value: file ? '—' : '0%' },
                                ].map(({ label, value }) => (
                                    <div key={label} className="ru-score-metric">
                                        <p className="ru-score-metric-label">{label}</p>
                                        <p className="ru-score-metric-value">{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
