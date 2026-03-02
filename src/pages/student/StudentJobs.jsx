import React, { useState, useMemo } from 'react';
import {
    RiSearchLine,
    RiMapPinLine,
    RiBriefcaseLine,
    RiMoneyDollarCircleLine,
    RiBookmarkLine,
    RiBookmarkFill,
    RiArrowRightLine,
    RiFilterLine,
    RiCloseLine,
    RiBuilding2Line,
    RiCheckboxCircleLine,
    RiEqualizerLine,
    RiFireLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useApplications } from '../../context/ApplicationsContext';
import './StudentJobs.css';

/* ══════════════════════════════════════════════════════
   MOCK DATA
══════════════════════════════════════════════════════ */
const STUDENT_SKILLS = [
    'React', 'JavaScript', 'Node.js', 'HTML', 'CSS', 'Git', 'Python', 'SQL',
];

const MOCK_JOBS = [
    {
        id: 1, title: 'Frontend Developer', company: 'Google',
        logo: 'G', logoColor: '#4285F4', logoBg: '#E8F0FE',
        location: 'Bangalore', type: 'Full-Time', salary: '₹18–24 LPA',
        salaryValue: 18,
        posted: '2 days ago', applicants: 342,
        skills: ['React', 'JavaScript', 'CSS', 'TypeScript', 'GraphQL'],
        description: 'Build next-gen web experiences on Google products used by billions.',
    },
    {
        id: 2, title: 'Full Stack Engineer', company: 'Stripe',
        logo: 'S', logoColor: '#635BFF', logoBg: '#EEECFF',
        location: 'Remote', type: 'Full-Time', salary: '₹22–30 LPA',
        salaryValue: 22,
        posted: '1 day ago', applicants: 187,
        skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'AWS'],
        description: 'Work on financial infrastructure that powers millions of businesses globally.',
    },
    {
        id: 3, title: 'React Native Developer', company: 'Swiggy',
        logo: 'Sw', logoColor: '#FC8019', logoBg: '#FFF3E0',
        location: 'Hyderabad', type: 'Full-Time', salary: '₹12–16 LPA',
        salaryValue: 12,
        posted: '3 days ago', applicants: 520,
        skills: ['React', 'React Native', 'JavaScript', 'Redux', 'Git'],
        description: 'Build mobile-first features for India\'s leading food delivery platform.',
    },
    {
        id: 4, title: 'Backend Engineer', company: 'Razorpay',
        logo: 'R', logoColor: '#2D9CDB', logoBg: '#E3F5FF',
        location: 'Bangalore', type: 'Full-Time', salary: '₹15–22 LPA',
        salaryValue: 15,
        posted: '5 days ago', applicants: 214,
        skills: ['Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Kafka'],
        description: 'Scale payment APIs that process millions of transactions daily.',
    },
    {
        id: 5, title: 'Data Science Intern', company: 'Amazon',
        logo: 'A', logoColor: '#FF9900', logoBg: '#FFF8E1',
        location: 'Chennai', type: 'Internship', salary: '₹60,000/mo',
        salaryValue: 6,
        posted: '1 week ago', applicants: 890,
        skills: ['Python', 'SQL', 'Machine Learning', 'TensorFlow', 'Pandas'],
        description: 'Work with massive datasets to power Amazon\'s recommendation engine.',
    },
    {
        id: 6, title: 'UI/UX Designer', company: 'Figma',
        logo: 'F', logoColor: '#F24E1E', logoBg: '#FEE8E2',
        location: 'Remote', type: 'Full-Time', salary: '₹14–18 LPA',
        salaryValue: 14,
        posted: '4 days ago', applicants: 145,
        skills: ['Figma', 'CSS', 'HTML', 'Prototyping', 'User Research'],
        description: 'Design tools that help teams collaborate on design at any scale.',
    },
    {
        id: 7, title: 'DevOps Engineer', company: 'Infosys',
        logo: 'I', logoColor: '#007CC3', logoBg: '#E0F3FF',
        location: 'Pune', type: 'Full-Time', salary: '₹8–12 LPA',
        salaryValue: 8,
        posted: '6 days ago', applicants: 320,
        skills: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Linux', 'Git'],
        description: 'Build and maintain CI/CD pipelines for enterprise-grade cloud deployments.',
    },
    {
        id: 8, title: 'Software Dev Intern', company: 'Microsoft',
        logo: 'M', logoColor: '#0078D4', logoBg: '#E5F1FB',
        location: 'Hyderabad', type: 'Internship', salary: '₹80,000/mo',
        salaryValue: 8,
        posted: '2 days ago', applicants: 1240,
        skills: ['JavaScript', 'React', 'C#', 'Azure', 'Git'],
        description: 'Intern on Azure cloud products building tools for developers worldwide.',
    },
    {
        id: 9, title: 'Python Developer', company: 'PhonePe',
        logo: 'P', logoColor: '#5F259F', logoBg: '#F3E8FF',
        location: 'Bangalore', type: 'Full-Time', salary: '₹12–18 LPA',
        salaryValue: 12,
        posted: '3 days ago', applicants: 275,
        skills: ['Python', 'Django', 'SQL', 'Redis', 'Docker'],
        description: 'Build scalable APIs that power India\'s largest UPI payment network.',
    },
    {
        id: 10, title: 'Frontend Intern', company: 'Zomato',
        logo: 'Z', logoColor: '#E23744', logoBg: '#FDECEA',
        location: 'Remote', type: 'Internship', salary: '₹25,000/mo',
        salaryValue: 2.5,
        posted: '1 week ago', applicants: 610,
        skills: ['React', 'HTML', 'CSS', 'JavaScript'],
        description: 'Build and ship user-facing features for Zomato\'s web platform.',
    },
    {
        id: 11, title: 'Machine Learning Engineer', company: 'Flipkart',
        logo: 'Fl', logoColor: '#F74F00', logoBg: '#FFF0EA',
        location: 'Bangalore', type: 'Full-Time', salary: '₹20–28 LPA',
        salaryValue: 20,
        posted: '5 days ago', applicants: 430,
        skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Machine Learning'],
        description: 'Apply ML to personalise the Flipkart shopping experience at scale.',
    },
    {
        id: 12, title: 'React Developer', company: 'CRED',
        logo: 'C', logoColor: '#1A1A2E', logoBg: '#E8E8F0',
        location: 'Bangalore', type: 'Full-Time', salary: '₹16–22 LPA',
        salaryValue: 16,
        posted: '2 days ago', applicants: 198,
        skills: ['React', 'JavaScript', 'Node.js', 'CSS', 'Redux', 'Git'],
        description: 'Build premium financial experiences for CRED\'s high-trust user base.',
    },
];

const LOCATIONS = ['All', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Remote'];
const JOB_TYPES = ['All', 'Full-Time', 'Internship', 'Part-Time'];
const SALARY_BANDS = [
    { label: 'Any', min: 0, max: Infinity },
    { label: '< ₹5 LPA', min: 0, max: 5 },
    { label: '₹5–10 LPA', min: 5, max: 10 },
    { label: '₹10–20 LPA', min: 10, max: 20 },
    { label: '>₹20 LPA', min: 20, max: Infinity },
];

const ALL_SKILLS = [...new Set(MOCK_JOBS.flatMap(j => j.skills))].sort();

/* ══════════════════════════════════════════════════════
   Helpers
══════════════════════════════════════════════════════ */
function calcMatch(studentSkills, jobSkills) {
    if (!jobSkills.length) return 100;
    const norm = s => s.toLowerCase().trim();
    const student = studentSkills.map(norm);
    const matched = jobSkills.filter(s => student.includes(norm(s))).length;
    return Math.round((matched / jobSkills.length) * 100);
}

function matchColor(pct) {
    if (pct >= 70) return 'match--high';
    if (pct >= 40) return 'match--mid';
    return 'match--low';
}

function matchLabel(pct) {
    if (pct >= 70) return 'Great Match';
    if (pct >= 40) return 'Partial Match';
    return 'Low Match';
}

/* ══════════════════════════════════════════════════════
   Job Card
══════════════════════════════════════════════════════ */
function JobCard({ job, studentSkills, saved, applied, onSave, onApply }) {
    const matchPct = calcMatch(studentSkills, job.skills);
    const colorClass = matchColor(matchPct);

    return (
        <div className={`jb-card ${applied ? 'jb-card--applied' : ''}`}>

            {/* Hot badge */}
            {job.applicants > 500 && (
                <div className="jb-hot-badge"><RiFireLine /> Trending</div>
            )}

            {/* Header */}
            <div className="jb-card-header">
                <div className="jb-logo" style={{ background: job.logoBg, color: job.logoColor }}>
                    {job.logo}
                </div>
                <div className="jb-header-info">
                    <h3 className="jb-title">{job.title}</h3>
                    <p className="jb-company">
                        <RiBuilding2Line /> {job.company}
                    </p>
                </div>
                {/* Match pill */}
                <div className={`jb-match-pill ${colorClass}`}>
                    <div className={`jb-match-ring ${colorClass}`}>
                        <svg viewBox="0 0 36 36">
                            <circle className="jb-ring-track" cx="18" cy="18" r="14" />
                            <circle
                                className="jb-ring-fill"
                                cx="18" cy="18" r="14"
                                strokeDasharray={`${2 * Math.PI * 14}`}
                                strokeDashoffset={`${2 * Math.PI * 14 * (1 - matchPct / 100)}`}
                            />
                        </svg>
                        <span className="jb-match-pct">{matchPct}%</span>
                    </div>
                    <span className="jb-match-label">{matchLabel(matchPct)}</span>
                </div>
            </div>

            {/* Meta row */}
            <div className="jb-meta">
                <span className="jb-meta-item">
                    <RiMapPinLine /> {job.location}
                </span>
                <span className="jb-meta-item">
                    <RiBriefcaseLine /> {job.type}
                </span>
                <span className="jb-meta-item">
                    <RiMoneyDollarCircleLine /> {job.salary}
                </span>
            </div>

            {/* Description */}
            <p className="jb-desc">{job.description}</p>

            {/* Skills */}
            <div className="jb-skills">
                {job.skills.map(skill => {
                    const has = studentSkills.map(s => s.toLowerCase()).includes(skill.toLowerCase());
                    return (
                        <span key={skill} className={`jb-skill-tag ${has ? 'jb-skill-tag--match' : ''}`}>
                            {has && <RiCheckboxCircleLine className="jb-skill-check" />}
                            {skill}
                        </span>
                    );
                })}
            </div>

            {/* Footer */}
            <div className="jb-card-footer">
                <span className="jb-posted">{job.posted} · {job.applicants.toLocaleString()} applicants</span>
                <div className="jb-actions">
                    <button
                        className={`jb-save-btn ${saved ? 'jb-save-btn--saved' : ''}`}
                        onClick={() => onSave(job.id)}
                        aria-label={saved ? 'Unsave job' : 'Save job'}
                        title={saved ? 'Saved' : 'Save for later'}
                    >
                        {saved ? <RiBookmarkFill /> : <RiBookmarkLine />}
                    </button>
                    <button
                        className={`jb-apply-btn ${applied ? 'jb-apply-btn--applied' : ''}`}
                        onClick={() => onApply(job.id)}
                    >
                        {applied
                            ? <><RiCheckboxCircleLine /> Applied</>
                            : <><RiArrowRightLine /> Apply Now</>}
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════
   Filter Sidebar
══════════════════════════════════════════════════════ */
function FilterSidebar({ filters, onChange, onReset, jobCount }) {
    return (
        <aside className="jb-sidebar">
            <div className="jb-sidebar-header">
                <span className="jb-sidebar-title"><RiEqualizerLine /> Filters</span>
                <button className="jb-reset-btn" onClick={onReset}>Reset all</button>
            </div>

            {/* Search */}
            <div className="jb-filter-group">
                <label className="jb-filter-label">Search</label>
                <div className="jb-search-wrap">
                    <RiSearchLine className="jb-search-icon" />
                    <input
                        type="text"
                        className="jb-search-input"
                        placeholder="Job title, company…"
                        value={filters.search}
                        onChange={e => onChange('search', e.target.value)}
                    />
                    {filters.search && (
                        <button className="jb-clear-btn" onClick={() => onChange('search', '')}>
                            <RiCloseLine />
                        </button>
                    )}
                </div>
            </div>

            {/* Location */}
            <div className="jb-filter-group">
                <label className="jb-filter-label">Location</label>
                <div className="jb-chip-group">
                    {LOCATIONS.map(loc => (
                        <button
                            key={loc}
                            className={`jb-chip ${filters.location === loc ? 'jb-chip--active' : ''}`}
                            onClick={() => onChange('location', loc)}
                        >
                            {loc}
                        </button>
                    ))}
                </div>
            </div>

            {/* Job Type */}
            <div className="jb-filter-group">
                <label className="jb-filter-label">Job Type</label>
                <div className="jb-chip-group">
                    {JOB_TYPES.map(type => (
                        <button
                            key={type}
                            className={`jb-chip ${filters.type === type ? 'jb-chip--active' : ''}`}
                            onClick={() => onChange('type', type)}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Salary */}
            <div className="jb-filter-group">
                <label className="jb-filter-label">Salary / Stipend</label>
                <div className="jb-radio-group">
                    {SALARY_BANDS.map(band => (
                        <label key={band.label} className="jb-radio-item">
                            <input
                                type="radio"
                                name="salary"
                                checked={filters.salaryLabel === band.label}
                                onChange={() => onChange('salary', band)}
                            />
                            <span>{band.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Skills */}
            <div className="jb-filter-group">
                <label className="jb-filter-label">Required Skills</label>
                <div className="jb-skills-filter">
                    {ALL_SKILLS.slice(0, 18).map(skill => (
                        <button
                            key={skill}
                            className={`jb-chip jb-chip--sm ${filters.skills.includes(skill) ? 'jb-chip--active' : ''}`}
                            onClick={() => {
                                const has = filters.skills.includes(skill);
                                onChange('skills', has ? filters.skills.filter(s => s !== skill) : [...filters.skills, skill]);
                            }}
                        >
                            {skill}
                        </button>
                    ))}
                </div>
            </div>

            <p className="jb-count-note">{jobCount} job{jobCount !== 1 ? 's' : ''} match your filters</p>
        </aside>
    );
}

/* ══════════════════════════════════════════════════════
   Main Page
══════════════════════════════════════════════════════ */
const DEFAULT_FILTERS = {
    search: '', location: 'All', type: 'All',
    salaryLabel: 'Any', salaryMin: 0, salaryMax: Infinity,
    skills: [],
};

export default function StudentJobs() {
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [saved, setSaved] = useState(new Set());
    const [sidebarOpen, setSidebar] = useState(false);
    const [tab, setTab] = useState('all'); // 'all' | 'saved'

    // Shared applications context
    const { addApplication, isApplied } = useApplications();

    // Student skills: could be loaded from localStorage in a real app
    const studentSkills = STUDENT_SKILLS;

    const handleFilter = (key, value) => {
        if (key === 'salary') {
            setFilters(f => ({ ...f, salaryLabel: value.label, salaryMin: value.min, salaryMax: value.max }));
        } else {
            setFilters(f => ({ ...f, [key]: value }));
        }
    };

    const handleReset = () => setFilters(DEFAULT_FILTERS);

    const handleSave = (id) => setSaved(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
    const handleApply = (job) => addApplication(job);

    const filtered = useMemo(() => {
        return MOCK_JOBS.filter(job => {
            const q = filters.search.toLowerCase();
            if (q && !job.title.toLowerCase().includes(q) && !job.company.toLowerCase().includes(q)) return false;
            if (filters.location !== 'All' && job.location !== filters.location) return false;
            if (filters.type !== 'All' && job.type !== filters.type) return false;
            if (job.salaryValue < filters.salaryMin || job.salaryValue > filters.salaryMax) return false;
            if (filters.skills.length && !filters.skills.some(s => job.skills.includes(s))) return false;
            if (tab === 'saved' && !saved.has(job.id)) return false;
            return true;
        }).sort((a, b) => calcMatch(studentSkills, b.skills) - calcMatch(studentSkills, a.skills));
    }, [filters, tab, saved, studentSkills]);

    const activeFilterCount = [
        filters.search, filters.location !== 'All', filters.type !== 'All',
        filters.salaryLabel !== 'Any', filters.skills.length > 0,
    ].filter(Boolean).length;

    return (
        <DashboardLayout>
            <div className="jb-page">

                {/* ── Page Header ── */}
                <div className="jb-page-header">
                    <div>
                        <h1 className="jb-page-title">Job Suggestions</h1>
                        <p className="jb-page-sub">
                            {MOCK_JOBS.length} opportunities · Sorted by your skill match
                        </p>
                    </div>

                    {/* Mobile filter toggle */}
                    <button
                        className="jb-filter-toggle"
                        onClick={() => setSidebar(o => !o)}
                    >
                        <RiFilterLine />
                        Filters
                        {activeFilterCount > 0 && (
                            <span className="jb-filter-badge">{activeFilterCount}</span>
                        )}
                    </button>
                </div>

                {/* ── Tabs ── */}
                <div className="jb-tabs">
                    <button
                        className={`jb-tab ${tab === 'all' ? 'jb-tab--active' : ''}`}
                        onClick={() => setTab('all')}
                    >
                        All Jobs <span className="jb-tab-count">{MOCK_JOBS.length}</span>
                    </button>
                    <button
                        className={`jb-tab ${tab === 'saved' ? 'jb-tab--active' : ''}`}
                        onClick={() => setTab('saved')}
                    >
                        <RiBookmarkFill /> Saved <span className="jb-tab-count">{saved.size}</span>
                    </button>
                </div>

                <div className="jb-layout">

                    {/* ── Desktop Sidebar ── */}
                    <div className="jb-sidebar-desktop">
                        <FilterSidebar
                            filters={filters}
                            onChange={handleFilter}
                            onReset={handleReset}
                            jobCount={filtered.length}
                        />
                    </div>

                    {/* ── Mobile Sidebar Overlay ── */}
                    {sidebarOpen && (
                        <>
                            <div className="jb-backdrop" onClick={() => setSidebar(false)} />
                            <div className="jb-sidebar-mobile">
                                <div className="jb-sidebar-mobile-header">
                                    <span>Filters</span>
                                    <button onClick={() => setSidebar(false)}><RiCloseLine size={20} /></button>
                                </div>
                                <FilterSidebar
                                    filters={filters}
                                    onChange={handleFilter}
                                    onReset={handleReset}
                                    jobCount={filtered.length}
                                />
                                <button
                                    className="btn-primary jb-apply-filter-btn"
                                    onClick={() => setSidebar(false)}
                                >
                                    Show {filtered.length} Jobs
                                </button>
                            </div>
                        </>
                    )}

                    {/* ── Job Grid ── */}
                    <main className="jb-grid-wrap">
                        {filtered.length === 0 ? (
                            <div className="jb-empty">
                                <RiSearchLine className="jb-empty-icon" />
                                <p className="jb-empty-title">No jobs found</p>
                                <p className="jb-empty-sub">Try adjusting your filters or search terms.</p>
                                <button className="btn-secondary" onClick={handleReset}>Clear Filters</button>
                            </div>
                        ) : (
                            <div className="jb-grid">
                                {filtered.map(job => (
                                    <JobCard
                                        key={job.id}
                                        job={job}
                                        studentSkills={studentSkills}
                                        saved={saved.has(job.id)}
                                        applied={isApplied(job.id)}
                                        onSave={handleSave}
                                        onApply={() => handleApply(job)}
                                    />
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </DashboardLayout>
    );
}
