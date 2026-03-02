import React, { useState, useMemo } from 'react';
import {
    RiSearchLine, RiFilterLine, RiDownloadLine, RiStarLine, RiStarFill,
    RiUserLine, RiCloseLine, RiFileTextLine, RiSortAsc, RiSortDesc,
    RiGroupLine, RiArrowUpDownLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useShortlisted } from '../../context/ShortlistedContext';
import './RecruiterCandidates.css';

const MOCK_CANDIDATES = [
    { id: 1, name: 'Arjun Sharma', branch: 'Computer Science', cgpa: 9.1, gradYear: 2025, skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Python'], hasResume: true },
    { id: 2, name: 'Priya Nair', branch: 'Information Technology', cgpa: 8.7, gradYear: 2025, skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'Pandas'], hasResume: true },
    { id: 3, name: 'Rohit Verma', branch: 'Electronics & Comm.', cgpa: 7.9, gradYear: 2026, skills: ['Embedded C', 'IoT', 'Arduino', 'MATLAB', 'Python'], hasResume: true },
    { id: 4, name: 'Sneha Iyer', branch: 'Computer Science', cgpa: 9.4, gradYear: 2025, skills: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'Kubernetes'], hasResume: true },
    { id: 5, name: 'Karan Mehta', branch: 'Mechanical Engineering', cgpa: 7.2, gradYear: 2026, skills: ['AutoCAD', 'SolidWorks', 'ANSYS', 'Python'], hasResume: false },
    { id: 6, name: 'Anjali Gupta', branch: 'Information Technology', cgpa: 8.3, gradYear: 2025, skills: ['React', 'CSS', 'JavaScript', 'Figma', 'Vue.js'], hasResume: true },
    { id: 7, name: 'Vikram Singh', branch: 'Computer Science', cgpa: 8.8, gradYear: 2024, skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'AWS'], hasResume: true },
    { id: 8, name: 'Meera Krishnan', branch: 'Data Science', cgpa: 9.2, gradYear: 2025, skills: ['Python', 'R', 'Machine Learning', 'TensorFlow', 'SQL', 'Tableau'], hasResume: true },
    { id: 9, name: 'Aditya Joshi', branch: 'Computer Science', cgpa: 7.6, gradYear: 2026, skills: ['C++', 'Data Structures', 'Algorithms', 'React', 'JavaScript'], hasResume: true },
    { id: 10, name: 'Nisha Patel', branch: 'Information Technology', cgpa: 8.0, gradYear: 2025, skills: ['Node.js', 'Express', 'MongoDB', 'React', 'TypeScript'], hasResume: false },
    { id: 11, name: 'Suresh Kumar', branch: 'Electrical Engineering', cgpa: 7.4, gradYear: 2026, skills: ['Power Systems', 'MATLAB', 'PLC', 'Python', 'AutoCAD'], hasResume: true },
    { id: 12, name: 'Divya Menon', branch: 'Data Science', cgpa: 8.9, gradYear: 2025, skills: ['Machine Learning', 'Deep Learning', 'Python', 'Keras', 'Pandas'], hasResume: true },
    { id: 13, name: 'Rahul Bose', branch: 'Computer Science', cgpa: 8.5, gradYear: 2024, skills: ['Go', 'Kubernetes', 'Docker', 'AWS', 'Microservices'], hasResume: true },
    { id: 14, name: 'Pooja Reddy', branch: 'Information Technology', cgpa: 7.8, gradYear: 2026, skills: ['Flutter', 'Dart', 'Firebase', 'React Native', 'JavaScript'], hasResume: true },
    { id: 15, name: 'Ankit Sharma', branch: 'Computer Science', cgpa: 9.0, gradYear: 2025, skills: ['Java', 'Android', 'Kotlin', 'Firebase', 'REST APIs'], hasResume: true },
    { id: 16, name: 'Kavya Nambiar', branch: 'Data Science', cgpa: 8.6, gradYear: 2025, skills: ['Python', 'SQL', 'Tableau', 'Power BI', 'Statistics'], hasResume: false },
    { id: 17, name: 'Sameer Rao', branch: 'Mechanical Engineering', cgpa: 6.8, gradYear: 2026, skills: ['CAD', 'Lean Manufacturing', 'Six Sigma'], hasResume: false },
    { id: 18, name: 'Tanya Sinha', branch: 'Computer Science', cgpa: 8.2, gradYear: 2026, skills: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'Jest'], hasResume: true },
    { id: 19, name: 'Gaurav Yadav', branch: 'Electronics & Comm.', cgpa: 7.5, gradYear: 2025, skills: ['VHDL', 'FPGA', 'Embedded C', 'Signal Processing'], hasResume: true },
    { id: 20, name: 'Riya Chakraborty', branch: 'Information Technology', cgpa: 8.4, gradYear: 2024, skills: ['Cybersecurity', 'Linux', 'Python', 'Networking', 'Ethical Hacking'], hasResume: true },
];

const ALL_SKILLS = [...new Set(MOCK_CANDIDATES.flatMap(c => c.skills))].sort();
const ALL_BRANCHES = [...new Set(MOCK_CANDIDATES.map(c => c.branch))].sort();
const ALL_YEARS = [...new Set(MOCK_CANDIDATES.map(c => c.gradYear))].sort();
const CGPA_OPTS = [{ label: 'Any', value: 0 }, { label: '6+', value: 6 }, { label: '7+', value: 7 },
{ label: '7.5+', value: 7.5 }, { label: '8+', value: 8 }, { label: '8.5+', value: 8.5 }, { label: '9+', value: 9 }];
const PRESET_JOB_SKILLS = ['React', 'Node.js', 'TypeScript', 'MongoDB'];

function calcMatch(cSkills, jSkills) {
    if (!jSkills.length) return 100;
    const m = jSkills.filter(s => cSkills.some(c => c.toLowerCase() === s.toLowerCase())).length;
    return Math.round((m / jSkills.length) * 100);
}
function matchCls(pct) { return pct >= 70 ? 'cs--green' : pct >= 40 ? 'cs--orange' : 'cs--red'; }
function initials(name) { return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2); }

function ProfileModal({ candidate, onClose, matchPct, isShortlisted, onShortlist }) {
    if (!candidate) return null;
    return (
        <div className="cs-modal-backdrop" onClick={onClose}>
            <div className="cs-modal" onClick={e => e.stopPropagation()}>
                <button className="cs-modal-close" onClick={onClose}><RiCloseLine /></button>
                <div className="cs-modal-header">
                    <div className="cs-modal-avatar">{initials(candidate.name)}</div>
                    <div>
                        <h2 className="cs-modal-name">{candidate.name}</h2>
                        <p className="cs-modal-branch">{candidate.branch} · Class of {candidate.gradYear}</p>
                    </div>
                    <span className={`cs-match-badge ${matchCls(matchPct)}`}>{matchPct}% match</span>
                </div>
                <div className="cs-modal-stats">
                    {[['CGPA', candidate.cgpa], ['Skills', candidate.skills.length],
                    ['Grad', candidate.gradYear], ['Resume', candidate.hasResume ? '✓' : '✗']].map(([l, v]) => (
                        <div key={l} className="cs-mstat">
                            <span className="cs-mstat-val">{v}</span>
                            <span className="cs-mstat-lbl">{l}</span>
                        </div>
                    ))}
                </div>
                <div className="cs-modal-section">
                    <h3 className="cs-modal-sec-title">Skills</h3>
                    <div className="cs-modal-skills">
                        {candidate.skills.map(s => <span key={s} className="cs-skill-chip">{s}</span>)}
                    </div>
                </div>
                <div className="cs-modal-footer">
                    <button
                        className={`cs-btn ${isShortlisted ? 'cs-btn--shortlisted' : 'cs-btn--shortlist'}`}
                        onClick={() => onShortlist(candidate)} disabled={isShortlisted}
                    >
                        {isShortlisted ? <><RiStarFill /> Shortlisted</> : <><RiStarLine /> Shortlist</>}
                    </button>
                    {candidate.hasResume && (
                        <button className="cs-btn cs-btn--download" onClick={() => alert('Resume download simulated!')}>
                            <RiDownloadLine /> Download Resume
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function RecruiterCandidates() {
    const [search, setSearch] = useState('');
    const [filterSkills, setFSkills] = useState([]);
    const [filterCgpa, setFCgpa] = useState(0);
    const [filterBranch, setFBranch] = useState('');
    const [filterYear, setFYear] = useState('');
    const [sortBy, setSortBy] = useState('cgpa');
    const [sortDir, setSortDir] = useState('desc');
    const [jobSkills, setJobSkills] = useState(PRESET_JOB_SKILLS);
    const [jInput, setJInput] = useState('');
    const { addToShortlist, isShortlisted: isSLCtx, shortlisted } = useShortlisted();
    const handleShortlist = (c) => addToShortlist({ ...c, matchPct: calcMatch(c.skills, jobSkills) });
    const isSL = (id) => isSLCtx(id);
    const [viewId, setViewId] = useState(null);
    const [filterOpen, setFilterOpen] = useState(false);

    const candidates = useMemo(() => {
        let list = MOCK_CANDIDATES.map(c => ({ ...c, matchPct: calcMatch(c.skills, jobSkills) }));
        if (search.trim()) { const q = search.toLowerCase(); list = list.filter(c => c.name.toLowerCase().includes(q)); }
        if (filterBranch) list = list.filter(c => c.branch === filterBranch);
        if (filterYear) list = list.filter(c => c.gradYear === +filterYear);
        if (filterCgpa) list = list.filter(c => c.cgpa >= filterCgpa);
        if (filterSkills.length) list = list.filter(c => filterSkills.every(s => c.skills.some(cs => cs.toLowerCase() === s.toLowerCase())));
        list.sort((a, b) => {
            const v = sortBy === 'cgpa' ? a.cgpa - b.cgpa : a.matchPct - b.matchPct;
            return sortDir === 'asc' ? v : -v;
        });
        return list;
    }, [search, filterSkills, filterCgpa, filterBranch, filterYear, sortBy, sortDir, jobSkills]);

    const toggleSkill = (s) => setFSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
    const toggleSort = (key) => { if (sortBy === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc'); else { setSortBy(key); setSortDir('desc'); } };
    const addJS = () => { const v = jInput.trim(); if (v && !jobSkills.includes(v)) setJobSkills(p => [...p, v]); setJInput(''); };
    const reset = () => { setSearch(''); setFSkills([]); setFCgpa(0); setFBranch(''); setFYear(''); };
    const afCount = (filterSkills.length > 0 ? 1 : 0) + (filterCgpa ? 1 : 0) + (filterBranch ? 1 : 0) + (filterYear ? 1 : 0);
    const modal = MOCK_CANDIDATES.find(c => c.id === viewId);

    return (
        <DashboardLayout>
            <div className="cs-page">
                {/* Header */}
                <div className="cs-page-hdr">
                    <div>
                        <h1 className="cs-page-title">Candidate Search</h1>
                        <p className="cs-page-sub">Find and shortlist candidates for your openings</p>
                    </div>
                    <div className="cs-hdr-right">
                        {shortlisted.length > 0 && <div className="cs-sl-count"><RiStarFill /> {shortlisted.length} shortlisted</div>}
                        <button className="cs-filter-toggle" onClick={() => setFilterOpen(o => !o)}>
                            <RiFilterLine /> Filters{afCount > 0 && <span className="cs-filter-badge">{afCount}</span>}
                        </button>
                    </div>
                </div>

                {/* Job skills bar */}
                <div className="cs-js-bar">
                    <span className="cs-js-label">Match against:</span>
                    <div className="cs-js-list">
                        {jobSkills.map(s => (
                            <span key={s} className="cs-js-chip">
                                {s}<button onClick={() => setJobSkills(p => p.filter(x => x !== s))}><RiCloseLine /></button>
                            </span>
                        ))}
                        <input
                            className="cs-js-input" placeholder="Add skill…" value={jInput}
                            onChange={e => setJInput(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addJS(); } }}
                        />
                    </div>
                </div>

                <div className="cs-layout">
                    {/* Filter Panel */}
                    <aside className={`cs-filters ${filterOpen ? 'cs-filters--open' : ''}`}>
                        <div className="cs-filters-hdr">
                            <span>Filters</span>
                            {afCount > 0 && <button className="cs-clear-btn" onClick={reset}>Clear</button>}
                        </div>

                        <div className="cs-filter-group">
                            <label className="cs-filter-lbl">Search by Name</label>
                            <div className="cs-search-wrap">
                                <RiSearchLine className="cs-search-icon" />
                                <input className="cs-search-input" placeholder="Student name…" value={search} onChange={e => setSearch(e.target.value)} />
                                {search && <button className="cs-search-clear" onClick={() => setSearch('')}><RiCloseLine /></button>}
                            </div>
                        </div>

                        <div className="cs-filter-group">
                            <label className="cs-filter-lbl">Minimum CGPA</label>
                            <div className="cs-cgpa-opts">
                                {CGPA_OPTS.map(o => (
                                    <button key={o.label} className={`cs-cgpa-chip ${filterCgpa === o.value ? 'cs-cgpa-chip--on' : ''}`} onClick={() => setFCgpa(o.value)}>{o.label}</button>
                                ))}
                            </div>
                        </div>

                        <div className="cs-filter-group">
                            <label className="cs-filter-lbl">Branch</label>
                            <select className="cs-select" value={filterBranch} onChange={e => setFBranch(e.target.value)}>
                                <option value="">All branches</option>
                                {ALL_BRANCHES.map(b => <option key={b}>{b}</option>)}
                            </select>
                        </div>

                        <div className="cs-filter-group">
                            <label className="cs-filter-lbl">Graduation Year</label>
                            <select className="cs-select" value={filterYear} onChange={e => setFYear(e.target.value)}>
                                <option value="">All years</option>
                                {ALL_YEARS.map(y => <option key={y}>{y}</option>)}
                            </select>
                        </div>

                        <div className="cs-filter-group">
                            <label className="cs-filter-lbl">Must-have Skills</label>
                            <div className="cs-skill-list">
                                {ALL_SKILLS.map(s => (
                                    <button key={s} className={`cs-skill-toggle ${filterSkills.includes(s) ? 'cs-skill-toggle--on' : ''}`} onClick={() => toggleSkill(s)}>{s}</button>
                                ))}
                            </div>
                        </div>
                    </aside>

                    {/* Results */}
                    <div className="cs-results">
                        <div className="cs-toolbar">
                            <span className="cs-result-count"><RiGroupLine /> {candidates.length} candidate{candidates.length !== 1 ? 's' : ''}</span>
                            <div className="cs-sort-group">
                                {[['cgpa', 'CGPA'], ['match', 'Match %']].map(([k, lbl]) => (
                                    <button key={k} className={`cs-sort-btn ${sortBy === k ? 'cs-sort-btn--on' : ''}`} onClick={() => toggleSort(k)}>
                                        {lbl} {sortBy === k && (sortDir === 'asc' ? <RiSortAsc /> : <RiSortDesc />)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Active filter chips */}
                        {(filterSkills.length || filterBranch || filterYear || filterCgpa > 0) ? (
                            <div className="cs-af-row">
                                {filterBranch && <span className="cs-af-chip">{filterBranch}<button onClick={() => setFBranch('')}><RiCloseLine /></button></span>}
                                {filterYear && <span className="cs-af-chip">{filterYear}<button onClick={() => setFYear('')}><RiCloseLine /></button></span>}
                                {filterCgpa > 0 && <span className="cs-af-chip">CGPA {filterCgpa}+<button onClick={() => setFCgpa(0)}><RiCloseLine /></button></span>}
                                {filterSkills.map(s => <span key={s} className="cs-af-chip cs-af-skill">{s}<button onClick={() => toggleSkill(s)}><RiCloseLine /></button></span>)}
                            </div>
                        ) : null}

                        {candidates.length === 0 && (
                            <div className="cs-empty">
                                <RiUserLine className="cs-empty-icon" />
                                <p className="cs-empty-title">No candidates found</p>
                                <p className="cs-empty-sub">Adjust your filters or search term.</p>
                                <button className="cs-btn cs-btn--outline" onClick={reset}>Reset Filters</button>
                            </div>
                        )}

                        {/* Desktop table */}
                        {candidates.length > 0 && (
                            <div className="cs-table-wrap">
                                <table className="cs-table">
                                    <thead>
                                        <tr>
                                            <th>Candidate</th>
                                            <th>Branch</th>
                                            <th className="cs-th-sort" onClick={() => toggleSort('cgpa')}>CGPA <RiArrowUpDownLine className={sortBy === 'cgpa' ? 'cs-th-active' : ''} /></th>
                                            <th>Skills</th>
                                            <th className="cs-th-sort" onClick={() => toggleSort('match')}>Match <RiArrowUpDownLine className={sortBy === 'match' ? 'cs-th-active' : ''} /></th>
                                            <th>Resume</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {candidates.map(c => (
                                            <tr key={c.id} className={isSL(c.id) ? 'cs-tr--sl' : ''}>
                                                <td>
                                                    <div className="cs-td-name">
                                                        <div className="cs-avatar">{initials(c.name)}</div>
                                                        <div><p className="cs-cname">{c.name}</p><p className="cs-cyear">{c.gradYear}</p></div>
                                                    </div>
                                                </td>
                                                <td><span className="cs-branch-txt">{c.branch}</span></td>
                                                <td><span className={`cs-cgpa-val ${c.cgpa >= 8.5 ? 'cs-cgpa--hi' : c.cgpa >= 7 ? 'cs-cgpa--mid' : 'cs-cgpa--lo'}`}>{c.cgpa}</span></td>
                                                <td>
                                                    <div className="cs-td-skills">
                                                        {c.skills.slice(0, 3).map(s => <span key={s} className="cs-skill-chip cs-skill-chip--sm">{s}</span>)}
                                                        {c.skills.length > 3 && <span className="cs-skill-chip cs-skill-chip--more">+{c.skills.length - 3}</span>}
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="cs-match-wrap">
                                                        <span className={`cs-match-pct ${matchCls(c.matchPct)}`}>{c.matchPct}%</span>
                                                        <div className="cs-match-bar"><div className={`cs-match-fill ${matchCls(c.matchPct)}`} style={{ width: `${c.matchPct}%` }} /></div>
                                                    </div>
                                                </td>
                                                <td>{c.hasResume ? <span className="cs-resume-badge"><RiFileTextLine /> Uploaded</span> : <span className="cs-resume-none">—</span>}</td>
                                                <td>
                                                    <div className="cs-td-actions">
                                                        <button className="cs-act-btn cs-act-view" onClick={() => setViewId(c.id)} title="View Profile"><RiUserLine /></button>
                                                        <button className={`cs-act-btn ${isSL(c.id) ? 'cs-act-sl--on' : 'cs-act-sl'}`} onClick={() => handleShortlist(c)} disabled={isSL(c.id)} title="Shortlist">
                                                            {isSL(c.id) ? <RiStarFill /> : <RiStarLine />}
                                                        </button>
                                                        {c.hasResume && <button className="cs-act-btn cs-act-dl" onClick={() => alert('Download simulated!')} title="Download Resume"><RiDownloadLine /></button>}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Mobile cards */}
                        {candidates.length > 0 && (
                            <div className="cs-cards">
                                {candidates.map(c => (
                                    <div key={c.id} className={`cs-card ${isSL(c.id) ? 'cs-card--sl' : ''}`}>
                                        <div className="cs-card-top">
                                            <div className="cs-card-name-row">
                                                <div className="cs-avatar">{initials(c.name)}</div>
                                                <div><p className="cs-cname">{c.name}</p><p className="cs-branch-txt">{c.branch} · {c.gradYear}</p></div>
                                            </div>
                                            <span className={`cs-match-badge ${matchCls(c.matchPct)}`}>{c.matchPct}%</span>
                                        </div>
                                        <div className="cs-card-row2">
                                            <span className={`cs-cgpa-val ${c.cgpa >= 8.5 ? 'cs-cgpa--hi' : c.cgpa >= 7 ? 'cs-cgpa--mid' : 'cs-cgpa--lo'}`}>CGPA {c.cgpa}</span>
                                            {c.hasResume && <span className="cs-resume-badge"><RiFileTextLine /> Resume</span>}
                                        </div>
                                        <div className="cs-td-skills">
                                            {c.skills.slice(0, 4).map(s => <span key={s} className="cs-skill-chip cs-skill-chip--sm">{s}</span>)}
                                            {c.skills.length > 4 && <span className="cs-skill-chip cs-skill-chip--more">+{c.skills.length - 4}</span>}
                                        </div>
                                        <div className="cs-card-acts">
                                            <button className="cs-btn cs-btn--sm cs-btn--outline" onClick={() => setViewId(c.id)}>View Profile</button>
                                            <button className={`cs-btn cs-btn--sm ${isSL(c.id) ? 'cs-btn--shortlisted' : 'cs-btn--shortlist'}`} onClick={() => handleShortlist(c)} disabled={isSL(c.id)}>
                                                {isSL(c.id) ? <><RiStarFill /> Shortlisted</> : <><RiStarLine /> Shortlist</>}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {viewId && (
                    <ProfileModal
                        candidate={modal}
                        matchPct={modal ? calcMatch(modal.skills, jobSkills) : 0}
                        isShortlisted={isSL(viewId)}
                        onShortlist={handleShortlist}
                        onClose={() => setViewId(null)}
                    />
                )}
            </div>
        </DashboardLayout>
    );
}
