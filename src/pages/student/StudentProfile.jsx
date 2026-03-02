import React, { useState, useRef } from 'react';
import { useAuth } from '../../hooks/useAuth';
import DashboardLayout from '../../layouts/DashboardLayout';
import {
    RiUserLine,
    RiGraduationCapLine,
    RiCodeSSlashLine,
    RiProjectorLine,
    RiAwardLine,
    RiAddLine,
    RiDeleteBinLine,
    RiSaveLine,
    RiCheckLine,
    RiGithubLine,
    RiLinkedinLine,
    RiPhoneLine,
    RiMailLine,
    RiCloseLine,
    RiEditLine,
} from 'react-icons/ri';
import './StudentProfile.css';

/* ─────────────────────────────────────
   Default State Factories
─────────────────────────────────────── */
const newEducation = () => ({
    id: crypto.randomUUID(),
    degree: '', college: '', branch: '', cgpa: '', gradYear: '',
});

const newProject = () => ({
    id: crypto.randomUUID(),
    title: '', description: '', technologies: '', githubLink: '',
});

const newCert = () => ({
    id: crypto.randomUUID(),
    name: '', issuer: '', year: '',
});

/* ─────────────────────────────────────
   Section Header Component
─────────────────────────────────────── */
function SectionHeader({ icon: Icon, title, subtitle, onAdd, addLabel }) {
    return (
        <div className="sp-section-header">
            <div className="sp-section-title-wrap">
                <div className="sp-section-icon"><Icon /></div>
                <div>
                    <h2 className="sp-section-title">{title}</h2>
                    {subtitle && <p className="sp-section-sub">{subtitle}</p>}
                </div>
            </div>
            {onAdd && (
                <button className="btn-secondary btn-sm sp-add-btn" onClick={onAdd} type="button">
                    <RiAddLine /> {addLabel || 'Add'}
                </button>
            )}
        </div>
    );
}

/* ─────────────────────────────────────
   Skill Tag Input
─────────────────────────────────────── */
function SkillTagInput({ category, skills, onAdd, onRemove }) {
    const [input, setInput] = useState('');
    const inputRef = useRef(null);

    const handleKeyDown = (e) => {
        if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
            e.preventDefault();
            onAdd(category, input.trim());
            setInput('');
        }
        if (e.key === 'Backspace' && !input && skills.length > 0) {
            onRemove(category, skills[skills.length - 1]);
        }
    };

    return (
        <div className="sp-tag-input-wrap" onClick={() => inputRef.current?.focus()}>
            {skills.map(skill => (
                <span key={skill} className={`sp-tag sp-tag-${category}`}>
                    {skill}
                    <button
                        type="button"
                        className="sp-tag-remove"
                        onClick={(e) => { e.stopPropagation(); onRemove(category, skill); }}
                        aria-label={`Remove ${skill}`}
                    >
                        <RiCloseLine />
                    </button>
                </span>
            ))}
            <input
                ref={inputRef}
                type="text"
                className="sp-tag-input"
                placeholder={skills.length === 0 ? 'Type and press Enter…' : ''}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
            />
        </div>
    );
}

/* ─────────────────────────────────────
   Main StudentProfile Page
─────────────────────────────────────── */
export default function StudentProfile() {
    const { user } = useAuth();
    const [saved, setSaved] = useState(false);
    const [errors, setErrors] = useState({});

    /* ── Personal Info ── */
    const [personal, setPersonal] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        linkedin: '',
        github: '',
    });

    /* ── Education ── */
    const [education, setEducation] = useState([newEducation()]);

    /* ── Skills ── */
    const [skills, setSkills] = useState({ technical: [], soft: [] });

    /* ── Projects ── */
    const [projects, setProjects] = useState([newProject()]);

    /* ── Certifications ── */
    const [certs, setCerts] = useState([newCert()]);

    /* ── Handlers: Personal ── */
    const handlePersonal = (e) => {
        setPersonal(p => ({ ...p, [e.target.name]: e.target.value }));
        setErrors(v => ({ ...v, [e.target.name]: '' }));
        setSaved(false);
    };

    /* ── Handlers: Education ── */
    const updateEdu = (id, field, value) => {
        setEducation(ed => ed.map(e => e.id === id ? { ...e, [field]: value } : e));
        setSaved(false);
    };
    const addEdu = () => setEducation(ed => [...ed, newEducation()]);
    const removeEdu = (id) => setEducation(ed => ed.filter(e => e.id !== id));

    /* ── Handlers: Skills ── */
    const addSkill = (cat, skill) => {
        setSkills(s => {
            if (s[cat].includes(skill)) return s;
            return { ...s, [cat]: [...s[cat], skill] };
        });
        setSaved(false);
    };
    const removeSkill = (cat, skill) => {
        setSkills(s => ({ ...s, [cat]: s[cat].filter(sk => sk !== skill) }));
        setSaved(false);
    };

    /* ── Handlers: Projects ── */
    const updateProj = (id, field, value) => {
        setProjects(ps => ps.map(p => p.id === id ? { ...p, [field]: value } : p));
        setSaved(false);
    };
    const addProj = () => setProjects(ps => [...ps, newProject()]);
    const removeProj = (id) => setProjects(ps => ps.filter(p => p.id !== id));

    /* ── Handlers: Certifications ── */
    const updateCert = (id, field, value) => {
        setCerts(cs => cs.map(c => c.id === id ? { ...c, [field]: value } : c));
        setSaved(false);
    };
    const addCert = () => setCerts(cs => [...cs, newCert()]);
    const removeCert = (id) => setCerts(cs => cs.filter(c => c.id !== id));

    /* ── Validation + Save ── */
    const validate = () => {
        const e = {};
        if (!personal.name.trim()) e.name = 'Name is required';
        if (!personal.email.trim()) e.email = 'Email is required';
        return e;
    };

    const handleSave = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) { setErrors(errs); return; }
        // In real app: dispatch to API. For now, just mark saved.
        console.log('Profile saved:', { personal, education, skills, projects, certs });
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const CURRENT_YEAR = new Date().getFullYear();
    const YEARS = Array.from({ length: 10 }, (_, i) => CURRENT_YEAR - 4 + i);

    return (
        <DashboardLayout>
            <form className="sp-form" onSubmit={handleSave} noValidate>

                {/* ── Page Header ── */}
                <div className="sp-page-header">
                    <div>
                        <h1 className="sp-page-title">My Profile</h1>
                        <p className="sp-page-sub">Manage your personal information, education, skills, and more.</p>
                    </div>
                    <button
                        type="submit"
                        className={`btn-primary sp-save-btn ${saved ? 'sp-save-btn--saved' : ''}`}
                    >
                        {saved ? <><RiCheckLine /> Saved!</> : <><RiSaveLine /> Save Profile</>}
                    </button>
                </div>

                {/* ══════════════════════════════════
            1. PERSONAL INFORMATION
        ══════════════════════════════════ */}
                <section className="sp-card">
                    <SectionHeader icon={RiUserLine} title="Personal Information" subtitle="Your basic contact details" />

                    <div className="sp-grid-2">
                        <div className="input-group">
                            <label className="input-label">Full Name <span className="sp-required">*</span></label>
                            <div className="input-icon-wrap">
                                <RiUserLine className="input-icon" />
                                <input
                                    type="text"
                                    name="name"
                                    value={personal.name}
                                    onChange={handlePersonal}
                                    className={`input-field input-with-icon ${errors.name ? 'input-error' : ''}`}
                                    placeholder="Alex Johnson"
                                />
                            </div>
                            {errors.name && <span className="input-error-msg">{errors.name}</span>}
                        </div>

                        <div className="input-group">
                            <label className="input-label">Email Address <span className="sp-required">*</span></label>
                            <div className="input-icon-wrap">
                                <RiMailLine className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    value={personal.email}
                                    readOnly
                                    className="input-field input-with-icon sp-readonly"
                                />
                            </div>
                            <span className="sp-readonly-note">Email is managed by your account</span>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Phone Number</label>
                            <div className="input-icon-wrap">
                                <RiPhoneLine className="input-icon" />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={personal.phone}
                                    onChange={handlePersonal}
                                    className="input-field input-with-icon"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">LinkedIn URL</label>
                            <div className="input-icon-wrap">
                                <RiLinkedinLine className="input-icon" />
                                <input
                                    type="url"
                                    name="linkedin"
                                    value={personal.linkedin}
                                    onChange={handlePersonal}
                                    className="input-field input-with-icon"
                                    placeholder="https://linkedin.com/in/yourname"
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">GitHub URL</label>
                            <div className="input-icon-wrap">
                                <RiGithubLine className="input-icon" />
                                <input
                                    type="url"
                                    name="github"
                                    value={personal.github}
                                    onChange={handlePersonal}
                                    className="input-field input-with-icon"
                                    placeholder="https://github.com/yourhandle"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════════
            2. EDUCATION
        ══════════════════════════════════ */}
                <section className="sp-card">
                    <SectionHeader
                        icon={RiGraduationCapLine}
                        title="Education"
                        subtitle="Add your academic background"
                        onAdd={addEdu}
                        addLabel="Add Education"
                    />

                    <div className="sp-entries">
                        {education.map((edu, idx) => (
                            <div key={edu.id} className="sp-entry-card">
                                <div className="sp-entry-header">
                                    <span className="sp-entry-label">Education #{idx + 1}</span>
                                    {education.length > 1 && (
                                        <button
                                            type="button"
                                            className="sp-remove-btn"
                                            onClick={() => removeEdu(edu.id)}
                                            aria-label="Remove education"
                                        >
                                            <RiDeleteBinLine />
                                        </button>
                                    )}
                                </div>
                                <div className="sp-grid-2">
                                    <div className="input-group">
                                        <label className="input-label">Degree</label>
                                        <input
                                            type="text"
                                            value={edu.degree}
                                            onChange={e => updateEdu(edu.id, 'degree', e.target.value)}
                                            className="input-field"
                                            placeholder="B.Tech / B.E. / M.Tech…"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Branch / Specialization</label>
                                        <input
                                            type="text"
                                            value={edu.branch}
                                            onChange={e => updateEdu(edu.id, 'branch', e.target.value)}
                                            className="input-field"
                                            placeholder="Computer Science"
                                        />
                                    </div>
                                    <div className="input-group sp-full-span">
                                        <label className="input-label">College / University</label>
                                        <input
                                            type="text"
                                            value={edu.college}
                                            onChange={e => updateEdu(edu.id, 'college', e.target.value)}
                                            className="input-field"
                                            placeholder="MIT College of Engineering, Pune"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">CGPA / Percentage</label>
                                        <input
                                            type="text"
                                            value={edu.cgpa}
                                            onChange={e => updateEdu(edu.id, 'cgpa', e.target.value)}
                                            className="input-field"
                                            placeholder="8.5 / 10"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Graduation Year</label>
                                        <select
                                            value={edu.gradYear}
                                            onChange={e => updateEdu(edu.id, 'gradYear', e.target.value)}
                                            className="input-field input-select"
                                        >
                                            <option value="">Select year…</option>
                                            {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ══════════════════════════════════
            3. SKILLS
        ══════════════════════════════════ */}
                <section className="sp-card">
                    <SectionHeader
                        icon={RiCodeSSlashLine}
                        title="Skills"
                        subtitle="Press Enter or comma to add a skill tag"
                    />

                    <div className="sp-skills-grid">
                        <div className="sp-skill-category">
                            <div className="sp-skill-category-label sp-skill-label--technical">
                                Technical Skills
                            </div>
                            <SkillTagInput
                                category="technical"
                                skills={skills.technical}
                                onAdd={addSkill}
                                onRemove={removeSkill}
                            />
                            <p className="sp-skill-hint">e.g. React, Node.js, Python, SQL, AWS</p>
                        </div>

                        <div className="sp-skill-category">
                            <div className="sp-skill-category-label sp-skill-label--soft">
                                Soft Skills
                            </div>
                            <SkillTagInput
                                category="soft"
                                skills={skills.soft}
                                onAdd={addSkill}
                                onRemove={removeSkill}
                            />
                            <p className="sp-skill-hint">e.g. Leadership, Communication, Teamwork</p>
                        </div>
                    </div>
                </section>

                {/* ══════════════════════════════════
            4. PROJECTS
        ══════════════════════════════════ */}
                <section className="sp-card">
                    <SectionHeader
                        icon={RiProjectorLine}
                        title="Projects"
                        subtitle="Showcase your work and side projects"
                        onAdd={addProj}
                        addLabel="Add Project"
                    />

                    <div className="sp-entries">
                        {projects.map((proj, idx) => (
                            <div key={proj.id} className="sp-entry-card">
                                <div className="sp-entry-header">
                                    <span className="sp-entry-label">Project #{idx + 1}</span>
                                    {projects.length > 1 && (
                                        <button
                                            type="button"
                                            className="sp-remove-btn"
                                            onClick={() => removeProj(proj.id)}
                                            aria-label="Remove project"
                                        >
                                            <RiDeleteBinLine />
                                        </button>
                                    )}
                                </div>
                                <div className="sp-grid-2">
                                    <div className="input-group">
                                        <label className="input-label">Project Title</label>
                                        <input
                                            type="text"
                                            value={proj.title}
                                            onChange={e => updateProj(proj.id, 'title', e.target.value)}
                                            className="input-field"
                                            placeholder="My Awesome Project"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Technologies Used</label>
                                        <input
                                            type="text"
                                            value={proj.technologies}
                                            onChange={e => updateProj(proj.id, 'technologies', e.target.value)}
                                            className="input-field"
                                            placeholder="React, Firebase, Tailwind"
                                        />
                                    </div>
                                    <div className="input-group sp-full-span">
                                        <label className="input-label">Description</label>
                                        <textarea
                                            rows={3}
                                            value={proj.description}
                                            onChange={e => updateProj(proj.id, 'description', e.target.value)}
                                            className="input-field sp-textarea"
                                            placeholder="Briefly describe what this project does and your role in it…"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">GitHub Link</label>
                                        <div className="input-icon-wrap">
                                            <RiGithubLine className="input-icon" />
                                            <input
                                                type="url"
                                                value={proj.githubLink}
                                                onChange={e => updateProj(proj.id, 'githubLink', e.target.value)}
                                                className="input-field input-with-icon"
                                                placeholder="https://github.com/you/project"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ══════════════════════════════════
            5. CERTIFICATIONS
        ══════════════════════════════════ */}
                <section className="sp-card">
                    <SectionHeader
                        icon={RiAwardLine}
                        title="Certifications"
                        subtitle="List relevant certifications and courses"
                        onAdd={addCert}
                        addLabel="Add Certification"
                    />

                    <div className="sp-entries">
                        {certs.map((cert, idx) => (
                            <div key={cert.id} className="sp-entry-card">
                                <div className="sp-entry-header">
                                    <span className="sp-entry-label">Certification #{idx + 1}</span>
                                    {certs.length > 1 && (
                                        <button
                                            type="button"
                                            className="sp-remove-btn"
                                            onClick={() => removeCert(cert.id)}
                                            aria-label="Remove certification"
                                        >
                                            <RiDeleteBinLine />
                                        </button>
                                    )}
                                </div>
                                <div className="sp-grid-3">
                                    <div className="input-group">
                                        <label className="input-label">Certification Name</label>
                                        <input
                                            type="text"
                                            value={cert.name}
                                            onChange={e => updateCert(cert.id, 'name', e.target.value)}
                                            className="input-field"
                                            placeholder="AWS Certified Developer"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Issuing Organization</label>
                                        <input
                                            type="text"
                                            value={cert.issuer}
                                            onChange={e => updateCert(cert.id, 'issuer', e.target.value)}
                                            className="input-field"
                                            placeholder="Amazon / Coursera / Google…"
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Year</label>
                                        <select
                                            value={cert.year}
                                            onChange={e => updateCert(cert.id, 'year', e.target.value)}
                                            className="input-field input-select"
                                        >
                                            <option value="">Select year…</option>
                                            {Array.from({ length: 8 }, (_, i) => CURRENT_YEAR - i).map(y => (
                                                <option key={y} value={y}>{y}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Bottom Save ── */}
                <div className="sp-bottom-bar">
                    <p className="sp-bottom-note">All changes are stored locally until you click Save.</p>
                    <button
                        type="submit"
                        className={`btn-primary btn-lg sp-save-btn ${saved ? 'sp-save-btn--saved' : ''}`}
                    >
                        {saved ? <><RiCheckLine /> Profile Saved!</> : <><RiSaveLine /> Save Profile</>}
                    </button>
                </div>

            </form>
        </DashboardLayout>
    );
}
