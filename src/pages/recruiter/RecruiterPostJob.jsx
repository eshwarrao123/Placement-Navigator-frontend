import React, { useState, useRef, useId } from 'react';
import {
    RiBriefcaseLine,
    RiMapPinLine,
    RiMoneyDollarCircleLine,
    RiCalendarLine,
    RiAddLine,
    RiCloseLine,
    RiEditLine,
    RiDeleteBin6Line,
    RiCheckboxCircleLine,
    RiAlertLine,
    RiTimeLine,
    RiGroupLine,
    RiFileTextLine,
    RiBuilding2Line,
    RiSendPlaneLine,
    RiBuildingLine,
    RiArrowDownSLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './RecruiterPostJob.css';

/* ── Constants ── */
const JOB_TYPES = ['Full-Time', 'Internship', 'Part-Time', 'Contract', 'Remote'];
const EXP_OPTIONS = ['Fresher (0 yrs)', '0–1 year', '1–2 years', '2–3 years', '3–5 years', '5+ years'];
const CGPA_OPTIONS = ['No minimum', '6.0+', '6.5+', '7.0+', '7.5+', '8.0+', '8.5+', '9.0+'];

const EMPTY_FORM = {
    title: '', type: '', location: '', salary: '',
    minCgpa: '', experience: '', deadline: '', description: '',
};

/* ── Seed posted jobs (mock) ── */
const SEED_JOBS = [
    {
        id: 1, title: 'React Developer', type: 'Full-Time', location: 'Bangalore, India',
        salary: '₹8–12 LPA', skills: ['React', 'TypeScript', 'Node.js'],
        minCgpa: '7.0+', experience: '0–1 year',
        deadline: '2026-03-20', description: 'We are looking for a talented React Developer to join our product team.',
        applicants: 34, postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 2, title: 'ML Intern', type: 'Internship', location: 'Remote',
        salary: '₹20,000/month', skills: ['Python', 'TensorFlow', 'SQL'],
        minCgpa: '8.0+', experience: 'Fresher (0 yrs)',
        deadline: '2026-03-15', description: 'Join our AI team and work on real-world ML projects.',
        applicants: 18, postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

/* ── Validation ── */
function validate(f, skills) {
    const e = {};
    if (!f.title.trim()) e.title = 'Job title is required.';
    if (!f.type) e.type = 'Select a job type.';
    if (!f.location.trim()) e.location = 'Location is required.';
    if (!f.deadline) e.deadline = 'Deadline is required.';
    if (!f.description.trim()) e.description = 'Job description is required.';
    if (skills.length === 0) e.skills = 'Add at least one required skill.';
    return e;
}

/* ── Field wrapper ── */
function Field({ label, error, children, required, half }) {
    return (
        <div className={`pj-field ${error ? 'pj-field--err' : ''} ${half ? 'pj-field--half' : ''}`}>
            <label className="pj-label">
                {label}{required && <span className="pj-req">*</span>}
            </label>
            {children}
            {error && <span className="pj-err-msg"><RiAlertLine />{error}</span>}
        </div>
    );
}

/* ── Tag Skills Input ── */
function SkillsInput({ skills, setSkills, disabled, error }) {
    const [input, setInput] = useState('');

    const add = () => {
        const val = input.trim();
        if (!val || skills.includes(val)) return;
        setSkills([...skills, val]);
        setInput('');
    };

    const remove = (s) => setSkills(skills.filter(x => x !== s));

    const onKey = (e) => {
        if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
        if (e.key === 'Backspace' && !input && skills.length) remove(skills[skills.length - 1]);
    };

    return (
        <div className={`pj-skills-wrap ${error ? 'pj-skills-wrap--err' : ''} ${disabled ? 'pj-skills-wrap--disabled' : ''}`}>
            {skills.map(s => (
                <span key={s} className="pj-skill-tag">
                    {s}
                    {!disabled && (
                        <button className="pj-skill-remove" onClick={() => remove(s)} type="button">
                            <RiCloseLine />
                        </button>
                    )}
                </span>
            ))}
            {!disabled && (
                <div className="pj-skills-input-row">
                    <input
                        className="pj-skills-input"
                        placeholder={skills.length ? '' : 'Type skill + Enter'}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={onKey}
                    />
                    {input && (
                        <button className="pj-skill-add-btn" onClick={add} type="button">
                            <RiAddLine />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

/* ── Posted Job Card ── */
function JobCard({ job, onEdit, onDelete }) {
    const daysLeft = Math.max(0, Math.round(
        (new Date(job.deadline) - Date.now()) / (1000 * 60 * 60 * 24)
    ));

    const urgency = daysLeft <= 3 ? 'urgent' : daysLeft <= 7 ? 'soon' : 'ok';

    return (
        <div className="pj-card">
            {/* Card top accent bar */}
            <div className={`pj-card-bar pj-card-bar--${job.type === 'Internship' ? 'intern' : job.type === 'Full-Time' ? 'full' : 'other'}`} />

            <div className="pj-card-body">
                <div className="pj-card-top">
                    <div className="pj-card-head">
                        <span className={`pj-type-badge pj-type--${job.type.toLowerCase().replace('-', '')}`}>
                            {job.type}
                        </span>
                        <h3 className="pj-card-title">{job.title}</h3>
                    </div>
                    <div className="pj-card-actions">
                        <button className="pj-act-btn pj-act-edit" onClick={() => onEdit(job)} title="Edit">
                            <RiEditLine />
                        </button>
                        <button className="pj-act-btn pj-act-del" onClick={() => onDelete(job.id)} title="Delete">
                            <RiDeleteBin6Line />
                        </button>
                    </div>
                </div>

                <div className="pj-card-meta">
                    <span className="pj-meta-item"><RiMapPinLine />{job.location}</span>
                    {job.salary && <span className="pj-meta-item"><RiMoneyDollarCircleLine />{job.salary}</span>}
                    {job.minCgpa && job.minCgpa !== 'No minimum' && (
                        <span className="pj-meta-item">CGPA: {job.minCgpa}</span>
                    )}
                    {job.experience && <span className="pj-meta-item"><RiBriefcaseLine />{job.experience}</span>}
                </div>

                <div className="pj-card-skills">
                    {job.skills.slice(0, 5).map(s => (
                        <span key={s} className="pj-skill-chip">{s}</span>
                    ))}
                    {job.skills.length > 5 && (
                        <span className="pj-skill-chip pj-skill-chip--more">+{job.skills.length - 5}</span>
                    )}
                </div>

                <p className="pj-card-desc">
                    {job.description.length > 120
                        ? job.description.slice(0, 120) + '…'
                        : job.description}
                </p>

                <div className="pj-card-footer">
                    <span className={`pj-deadline pj-deadline--${urgency}`}>
                        <RiCalendarLine />
                        Deadline: {new Date(job.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {daysLeft === 0
                            ? ' (Today!)'
                            : ` (${daysLeft}d left)`}
                    </span>
                    <span className="pj-applicants">
                        <RiGroupLine /> {job.applicants} applicants
                    </span>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════════════ */
export default function RecruiterPostJob() {
    const [jobs, setJobs] = useState(SEED_JOBS);
    const [form, setForm] = useState(EMPTY_FORM);
    const [skills, setSkills] = useState([]);
    const [errors, setErrors] = useState({});
    const [editId, setEditId] = useState(null);
    const [submitted, setSubmit] = useState(false);
    const formRef = useRef(null);

    const change = (k, v) => {
        setForm(f => ({ ...f, [k]: v }));
        if (errors[k]) setErrors(e => { const n = { ...e }; delete n[k]; return n; });
    };

    /* ── Submit / Update ── */
    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate(form, skills);
        if (Object.keys(errs).length) { setErrors(errs); return; }

        if (editId !== null) {
            setJobs(prev => prev.map(j =>
                j.id === editId ? { ...j, ...form, skills } : j
            ));
            setEditId(null);
        } else {
            const newJob = {
                id: Date.now(), ...form, skills,
                applicants: 0,
                postedAt: new Date().toISOString(),
            };
            setJobs(prev => [newJob, ...prev]);
        }

        setForm(EMPTY_FORM);
        setSkills([]);
        setErrors({});
        setSubmit(true);
        setTimeout(() => setSubmit(false), 3000);
    };

    /* ── Edit ── */
    const handleEdit = (job) => {
        setForm({
            title: job.title, type: job.type, location: job.location,
            salary: job.salary, minCgpa: job.minCgpa, experience: job.experience,
            deadline: job.deadline, description: job.description,
        });
        setSkills([...job.skills]);
        setEditId(job.id);
        setErrors({});
        formRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    /* ── Delete ── */
    const handleDelete = (id) => setJobs(prev => prev.filter(j => j.id !== id));

    /* ── Cancel edit ── */
    const handleCancel = () => {
        setForm(EMPTY_FORM);
        setSkills([]);
        setEditId(null);
        setErrors({});
    };

    return (
        <DashboardLayout>
            <div className="pj-page">

                {/* ── Page Header ── */}
                <div className="pj-page-hdr">
                    <div>
                        <h1 className="pj-page-title">{editId ? 'Edit Job Posting' : 'Post a Job'}</h1>
                        <p className="pj-page-sub">
                            {editId
                                ? 'Update the job details below'
                                : 'Create a new job posting for students to apply'}
                        </p>
                    </div>
                    {submitted && (
                        <div className="pj-toast">
                            <RiCheckboxCircleLine />
                            {editId !== null ? 'Job updated!' : 'Job posted successfully!'}
                        </div>
                    )}
                </div>

                {/* ════ JOB FORM ════ */}
                <form className="pj-form-card" onSubmit={handleSubmit} ref={formRef} noValidate>
                    <div className="pj-form-hdr">
                        <RiFileTextLine className="pj-form-hdr-icon" />
                        <span>{editId ? 'Update Job Details' : 'Job Details'}</span>
                    </div>

                    <div className="pj-form-grid">

                        <Field label="Job Title" error={errors.title} required>
                            <div className="pj-input-wrap">
                                <RiBriefcaseLine className="pj-fi" />
                                <input
                                    className={`pj-input pj-input--icon ${errors.title ? 'pj-input--err' : ''}`}
                                    placeholder="e.g. React Developer"
                                    value={form.title}
                                    onChange={e => change('title', e.target.value)}
                                />
                            </div>
                        </Field>

                        <Field label="Job Type" error={errors.type} required>
                            <div className="pj-input-wrap">
                                <RiBuildingLine className="pj-fi" />
                                <select
                                    className={`pj-select pj-input--icon ${errors.type ? 'pj-input--err' : ''}`}
                                    value={form.type}
                                    onChange={e => change('type', e.target.value)}
                                >
                                    <option value="">Select type</option>
                                    {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
                                </select>
                            </div>
                        </Field>

                        <Field label="Location" error={errors.location} required>
                            <div className="pj-input-wrap">
                                <RiMapPinLine className="pj-fi" />
                                <input
                                    className={`pj-input pj-input--icon ${errors.location ? 'pj-input--err' : ''}`}
                                    placeholder="e.g. Bangalore, India / Remote"
                                    value={form.location}
                                    onChange={e => change('location', e.target.value)}
                                />
                            </div>
                        </Field>

                        <Field label="Salary / Stipend" error={errors.salary}>
                            <div className="pj-input-wrap">
                                <RiMoneyDollarCircleLine className="pj-fi" />
                                <input
                                    className="pj-input pj-input--icon"
                                    placeholder="e.g. ₹8–12 LPA or ₹20,000/month"
                                    value={form.salary}
                                    onChange={e => change('salary', e.target.value)}
                                />
                            </div>
                        </Field>

                        <Field label="Minimum CGPA" error={errors.minCgpa}>
                            <select
                                className="pj-select"
                                value={form.minCgpa}
                                onChange={e => change('minCgpa', e.target.value)}
                            >
                                <option value="">No minimum</option>
                                {CGPA_OPTIONS.filter(o => o !== 'No minimum').map(o => <option key={o}>{o}</option>)}
                            </select>
                        </Field>

                        <Field label="Experience Required" error={errors.experience}>
                            <select
                                className="pj-select"
                                value={form.experience}
                                onChange={e => change('experience', e.target.value)}
                            >
                                <option value="">Select</option>
                                {EXP_OPTIONS.map(o => <option key={o}>{o}</option>)}
                            </select>
                        </Field>

                        <Field label="Application Deadline" error={errors.deadline} required>
                            <div className="pj-input-wrap">
                                <RiCalendarLine className="pj-fi" />
                                <input
                                    type="date"
                                    className={`pj-input pj-input--icon ${errors.deadline ? 'pj-input--err' : ''}`}
                                    value={form.deadline}
                                    min={new Date().toISOString().split('T')[0]}
                                    onChange={e => change('deadline', e.target.value)}
                                />
                            </div>
                        </Field>

                    </div>

                    {/* Skills */}
                    <Field label="Required Skills" error={errors.skills} required>
                        <SkillsInput
                            skills={skills}
                            setSkills={(s) => {
                                setSkills(s);
                                if (errors.skills) setErrors(e => { const n = { ...e }; delete n.skills; return n; });
                            }}
                            disabled={false}
                            error={errors.skills}
                        />
                        <p className="pj-hint">Press Enter or comma to add a skill · Backspace to remove</p>
                    </Field>

                    {/* Description */}
                    <Field label="Job Description" error={errors.description} required>
                        <textarea
                            className={`pj-textarea ${errors.description ? 'pj-input--err' : ''}`}
                            placeholder="Describe responsibilities, qualifications, perks, and what makes this role exciting..."
                            value={form.description}
                            rows={6}
                            maxLength={2000}
                            onChange={e => change('description', e.target.value)}
                        />
                        <span className="pj-char">{form.description.length}/2000</span>
                    </Field>

                    {/* Actions */}
                    <div className="pj-form-footer">
                        {editId && (
                            <button type="button" className="pj-btn pj-btn--ghost" onClick={handleCancel}>
                                Cancel
                            </button>
                        )}
                        <button type="submit" className="pj-btn pj-btn--primary">
                            <RiSendPlaneLine />
                            {editId ? 'Update Job' : 'Post Job'}
                        </button>
                    </div>
                </form>

                {/* ════ POSTED JOBS ════ */}
                <div className="pj-posted-section">
                    <div className="pj-posted-hdr">
                        <h2 className="pj-posted-title">
                            Posted Jobs
                            <span className="pj-posted-count">{jobs.length}</span>
                        </h2>
                        <p className="pj-posted-sub">Manage your active and recent job postings</p>
                    </div>

                    {jobs.length === 0 ? (
                        <div className="pj-empty">
                            <RiBriefcaseLine className="pj-empty-icon" />
                            <p className="pj-empty-title">No jobs posted yet</p>
                            <p className="pj-empty-sub">Fill in the form above to post your first job opening.</p>
                        </div>
                    ) : (
                        <div className="pj-jobs-grid">
                            {jobs.map(job => (
                                <JobCard
                                    key={job.id}
                                    job={job}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </DashboardLayout>
    );
}
