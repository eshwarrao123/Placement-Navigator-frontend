import React, { useState, useRef } from 'react';
import {
    RiBuildingLine,
    RiGlobalLine,
    RiMapPinLine,
    RiGroupLine,
    RiEditLine,
    RiSaveLine,
    RiImageAddLine,
    RiDeleteBin6Line,
    RiRefreshLine,
    RiCheckboxCircleLine,
    RiAlertLine,
    RiFileTextLine,
    RiPhoneLine,
    RiLinkedinBoxLine,
    RiLink,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './RecruiterCompanyProfile.css';

/* ── Industry options ── */
const INDUSTRIES = [
    'Technology', 'Finance & Banking', 'Healthcare', 'E-Commerce',
    'Education', 'Manufacturing', 'Consulting', 'Media & Entertainment',
    'Logistics', 'Real Estate', 'Automotive', 'Telecom', 'Other',
];

const COMPANY_SIZES = [
    '1–10 employees', '11–50 employees', '51–200 employees',
    '201–500 employees', '501–1000 employees', '1001–5000 employees',
    '5000+ employees',
];

/* ── Seed data ── */
const INITIAL = {
    name: '',
    industry: '',
    website: '',
    linkedin: '',
    phone: '',
    location: '',
    city: '',
    country: '',
    size: '',
    founded: '',
    description: '',
    tagline: '',
};

/* ── Validators ── */
function validate(fields) {
    const errs = {};
    if (!fields.name.trim()) errs.name = 'Company name is required.';
    if (!fields.industry) errs.industry = 'Please select an industry.';
    if (!fields.location.trim()) errs.location = 'Headquarters location is required.';
    if (!fields.size) errs.size = 'Please select company size.';
    if (!fields.description.trim()) errs.description = 'Company description is required.';
    if (fields.website && !/^https?:\/\/.+\..+/.test(fields.website))
        errs.website = 'Enter a valid URL (e.g. https://company.com)';
    if (fields.founded && (isNaN(fields.founded) || +fields.founded < 1800 || +fields.founded > 2026))
        errs.founded = 'Enter a valid founding year.';
    return errs;
}

/* ═══════════════════════════════════════════════════════
   Field Component
═══════════════════════════════════════════════════════ */
function Field({ label, error, children, required }) {
    return (
        <div className={`cp-field ${error ? 'cp-field--error' : ''}`}>
            <label className="cp-label">
                {label}
                {required && <span className="cp-required">*</span>}
            </label>
            {children}
            {error && (
                <span className="cp-error-msg">
                    <RiAlertLine /> {error}
                </span>
            )}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Logo Upload Area
═══════════════════════════════════════════════════════ */
function LogoUpload({ logo, onUpload, onDelete, editing }) {
    const fileRef = useRef(null);

    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) return;
        const url = URL.createObjectURL(file);
        onUpload(url, file.name);
    };

    return (
        <div className="cp-logo-section">
            <p className="cp-section-subtitle">Company Logo</p>
            <div className="cp-logo-wrapper">
                {logo ? (
                    <div className="cp-logo-preview-wrap">
                        <img src={logo} alt="Company logo" className="cp-logo-preview" />
                        {editing && (
                            <div className="cp-logo-overlay">
                                <button className="cp-logo-action" onClick={() => fileRef.current?.click()} title="Replace">
                                    <RiRefreshLine />
                                </button>
                                <button className="cp-logo-action cp-logo-action--del" onClick={onDelete} title="Remove">
                                    <RiDeleteBin6Line />
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <button
                        className="cp-logo-upload-btn"
                        onClick={() => editing && fileRef.current?.click()}
                        disabled={!editing}
                    >
                        <RiImageAddLine className="cp-logo-upload-icon" />
                        <span>Upload Logo</span>
                        <span className="cp-logo-upload-hint">PNG, JPG, SVG · Max 2 MB</span>
                    </button>
                )}
                <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="cp-file-hidden"
                    onChange={handleFile}
                />
            </div>
            {logo && editing && (
                <p className="cp-logo-replace-hint">Click the logo to replace or remove it</p>
            )}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Company Preview Card
═══════════════════════════════════════════════════════ */
function PreviewCard({ fields, logo }) {
    const initials = fields.name
        ? fields.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
        : '?';

    return (
        <div className="cp-preview">
            <p className="cp-section-label">Preview</p>
            <div className="cp-preview-card">
                {/* Logo / Initials */}
                <div className="cp-preview-logo">
                    {logo ? (
                        <img src={logo} alt="logo" className="cp-preview-logo-img" />
                    ) : (
                        <div className="cp-preview-initials">{initials}</div>
                    )}
                </div>

                <h2 className="cp-preview-name">
                    {fields.name || <span className="cp-preview-placeholder">Company Name</span>}
                </h2>
                {fields.tagline && <p className="cp-preview-tagline">{fields.tagline}</p>}

                <div className="cp-preview-meta">
                    {fields.industry && (
                        <span className="cp-preview-tag"><RiBuildingLine />{fields.industry}</span>
                    )}
                    {fields.location && (
                        <span className="cp-preview-tag"><RiMapPinLine />{fields.location}</span>
                    )}
                    {fields.size && (
                        <span className="cp-preview-tag"><RiGroupLine />{fields.size}</span>
                    )}
                    {fields.founded && (
                        <span className="cp-preview-tag">Est. {fields.founded}</span>
                    )}
                </div>

                {fields.description && (
                    <p className="cp-preview-desc">
                        {fields.description.length > 180
                            ? fields.description.slice(0, 180) + '…'
                            : fields.description}
                    </p>
                )}

                <div className="cp-preview-links">
                    {fields.website && (
                        <a href={fields.website} target="_blank" rel="noreferrer" className="cp-preview-link">
                            <RiGlobalLine /> Website
                        </a>
                    )}
                    {fields.linkedin && (
                        <a href={fields.linkedin} target="_blank" rel="noreferrer" className="cp-preview-link">
                            <RiLinkedinBoxLine /> LinkedIn
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════════════ */
export default function RecruiterCompanyProfile() {
    const [fields, setFields] = useState(INITIAL);
    const [errors, setErrors] = useState({});
    const [logo, setLogo] = useState(null);
    const [editing, setEditing] = useState(true);
    const [saved, setSaved] = useState(false);

    const change = (k, v) => {
        setFields(f => ({ ...f, [k]: v }));
        if (errors[k]) setErrors(e => { const n = { ...e }; delete n[k]; return n; });
    };

    const handleSave = () => {
        const errs = validate(fields);
        if (Object.keys(errs).length) { setErrors(errs); return; }
        setErrors({});
        setEditing(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleEdit = () => {
        setEditing(true);
        setSaved(false);
    };

    return (
        <DashboardLayout>
            <div className="cp-scroll-wrapper">
                <div className="cp-page">

                    {/* ── Header ── */}
                    <div className="cp-page-header">
                        <div>
                            <h1 className="cp-page-title">Company Profile</h1>
                            <p className="cp-page-sub">Manage your company information visible to students</p>
                        </div>
                        <div className="cp-header-actions">
                            {saved && (
                                <span className="cp-saved-toast">
                                    <RiCheckboxCircleLine /> Profile saved successfully!
                                </span>
                            )}
                            {editing ? (
                                <button className="cp-btn cp-btn--primary" onClick={handleSave}>
                                    <RiSaveLine /> Save Profile
                                </button>
                            ) : (
                                <button className="cp-btn cp-btn--outline" onClick={handleEdit}>
                                    <RiEditLine /> Edit Profile
                                </button>
                            )}
                        </div>
                    </div>

                    {/* ── 2-column layout ── */}
                    <div className="cp-layout">

                        {/* ══ LEFT — Form ══ */}
                        <div className="cp-form-col">

                            {/* ── Logo ── */}
                            <div className="cp-card">
                                <h2 className="cp-section-label">Brand Identity</h2>
                                <LogoUpload
                                    logo={logo}
                                    onUpload={(url) => setLogo(url)}
                                    onDelete={() => setLogo(null)}
                                    editing={editing}
                                />
                            </div>

                            {/* ── Basic Information ── */}
                            <div className="cp-card">
                                <h2 className="cp-section-label">Basic Information</h2>
                                <div className="cp-grid-2">

                                    <Field label="Company Name" error={errors.name} required>
                                        <input
                                            className={`cp-input ${errors.name ? 'cp-input--error' : ''}`}
                                            placeholder="e.g. Acme Corp"
                                            value={fields.name}
                                            disabled={!editing}
                                            onChange={e => change('name', e.target.value)}
                                        />
                                    </Field>

                                    <Field label="Industry" error={errors.industry} required>
                                        <select
                                            className={`cp-select ${errors.industry ? 'cp-input--error' : ''}`}
                                            value={fields.industry}
                                            disabled={!editing}
                                            onChange={e => change('industry', e.target.value)}
                                        >
                                            <option value="">Select industry</option>
                                            {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
                                        </select>
                                    </Field>

                                    <Field label="Company Size" error={errors.size} required>
                                        <select
                                            className={`cp-select ${errors.size ? 'cp-input--error' : ''}`}
                                            value={fields.size}
                                            disabled={!editing}
                                            onChange={e => change('size', e.target.value)}
                                        >
                                            <option value="">Select size</option>
                                            {COMPANY_SIZES.map(s => <option key={s}>{s}</option>)}
                                        </select>
                                    </Field>

                                    <Field label="Founded Year" error={errors.founded}>
                                        <input
                                            className={`cp-input ${errors.founded ? 'cp-input--error' : ''}`}
                                            placeholder="e.g. 2010"
                                            value={fields.founded}
                                            disabled={!editing}
                                            maxLength={4}
                                            onChange={e => change('founded', e.target.value)}
                                        />
                                    </Field>

                                    <Field label="Tagline / Motto" error={errors.tagline}>
                                        <input
                                            className="cp-input"
                                            placeholder="e.g. Building the future of work"
                                            value={fields.tagline}
                                            disabled={!editing}
                                            onChange={e => change('tagline', e.target.value)}
                                        />
                                    </Field>

                                    <Field label="Phone" error={errors.phone}>
                                        <div className="cp-input-icon-wrap">
                                            <RiPhoneLine className="cp-input-icon" />
                                            <input
                                                className="cp-input cp-input--icon"
                                                placeholder="+91 98765 43210"
                                                value={fields.phone}
                                                disabled={!editing}
                                                onChange={e => change('phone', e.target.value)}
                                            />
                                        </div>
                                    </Field>

                                </div>

                                <Field label="Company Description" error={errors.description} required>
                                    <textarea
                                        className={`cp-textarea ${errors.description ? 'cp-input--error' : ''}`}
                                        placeholder="Describe your company, culture, mission, and what makes it a great place to work..."
                                        value={fields.description}
                                        disabled={!editing}
                                        rows={5}
                                        maxLength={1000}
                                        onChange={e => change('description', e.target.value)}
                                    />
                                    <span className="cp-char-count">{fields.description.length}/1000</span>
                                </Field>
                            </div>

                            {/* ── Online Presence ── */}
                            <div className="cp-card">
                                <h2 className="cp-section-label">Online Presence</h2>
                                <div className="cp-grid-2">

                                    <Field label="Website" error={errors.website}>
                                        <div className="cp-input-icon-wrap">
                                            <RiGlobalLine className="cp-input-icon" />
                                            <input
                                                className={`cp-input cp-input--icon ${errors.website ? 'cp-input--error' : ''}`}
                                                placeholder="https://company.com"
                                                value={fields.website}
                                                disabled={!editing}
                                                onChange={e => change('website', e.target.value)}
                                            />
                                        </div>
                                    </Field>

                                    <Field label="LinkedIn Page" error={errors.linkedin}>
                                        <div className="cp-input-icon-wrap">
                                            <RiLinkedinBoxLine className="cp-input-icon" />
                                            <input
                                                className="cp-input cp-input--icon"
                                                placeholder="https://linkedin.com/company/..."
                                                value={fields.linkedin}
                                                disabled={!editing}
                                                onChange={e => change('linkedin', e.target.value)}
                                            />
                                        </div>
                                    </Field>

                                </div>
                            </div>

                            {/* ── Location ── */}
                            <div className="cp-card">
                                <h2 className="cp-section-label">Location</h2>
                                <div className="cp-grid-2">

                                    <Field label="Headquarters" error={errors.location} required>
                                        <div className="cp-input-icon-wrap">
                                            <RiMapPinLine className="cp-input-icon" />
                                            <input
                                                className={`cp-input cp-input--icon ${errors.location ? 'cp-input--error' : ''}`}
                                                placeholder="e.g. Bangalore, India"
                                                value={fields.location}
                                                disabled={!editing}
                                                onChange={e => change('location', e.target.value)}
                                            />
                                        </div>
                                    </Field>

                                    <Field label="City" error={errors.city}>
                                        <input
                                            className="cp-input"
                                            placeholder="City"
                                            value={fields.city}
                                            disabled={!editing}
                                            onChange={e => change('city', e.target.value)}
                                        />
                                    </Field>

                                    <Field label="Country" error={errors.country}>
                                        <input
                                            className="cp-input"
                                            placeholder="Country"
                                            value={fields.country}
                                            disabled={!editing}
                                            onChange={e => change('country', e.target.value)}
                                        />
                                    </Field>

                                </div>
                            </div>

                        </div>

                        {/* ══ RIGHT — Preview ══ */}
                        <div className="cp-preview-col">
                            <PreviewCard fields={fields} logo={logo} />

                            {/* Completion checklist */}
                            <div className="cp-card cp-checklist">
                                <h2 className="cp-section-label">Profile Completeness</h2>
                                {[
                                    { label: 'Company Name', done: !!fields.name.trim() },
                                    { label: 'Industry', done: !!fields.industry },
                                    { label: 'Description', done: !!fields.description.trim() },
                                    { label: 'Location', done: !!fields.location.trim() },
                                    { label: 'Company Size', done: !!fields.size },
                                    { label: 'Website', done: !!fields.website.trim() },
                                    { label: 'Company Logo', done: !!logo },
                                ].map(item => {
                                    return (
                                        <div key={item.label} className={`cp-check-item ${item.done ? 'cp-check-item--done' : ''}`}>
                                            <span className="cp-check-dot" />
                                            <span className="cp-check-label">{item.label}</span>
                                            {item.done && <RiCheckboxCircleLine className="cp-check-icon" />}
                                        </div>
                                    );
                                })}
                                <div className="cp-completeness-bar-wrap">
                                    {(() => {
                                        const items = [
                                            !!fields.name.trim(), !!fields.industry, !!fields.description.trim(),
                                            !!fields.location.trim(), !!fields.size, !!fields.website.trim(), !!logo,
                                        ];
                                        const pct = Math.round((items.filter(Boolean).length / items.length) * 100);
                                        return (
                                            <>
                                                <div className="cp-completeness-bar">
                                                    <div className="cp-completeness-fill" style={{ width: `${pct}%` }} />
                                                </div>
                                                <span className="cp-completeness-pct">{pct}% complete</span>
                                            </>
                                        );
                                    })()}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
