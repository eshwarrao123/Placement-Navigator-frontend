import React, { createContext, useContext, useState } from 'react';

/* ═══════════════════════════════════════════
   ApplicationsContext
   Shared state for job applications across
   StudentJobs and StudentApplications pages.
═══════════════════════════════════════════ */

const ApplicationsContext = createContext(null);

/* ── Seed data: realistic demo applications ── */
const SEED = [
    {
        id: 1,
        jobTitle: 'React Native Developer',
        company: 'Swiggy',
        location: 'Hyderabad',
        type: 'Full-Time',
        salary: '₹12–16 LPA',
        appliedDate: '2026-02-10T08:30:00.000Z',
        status: 'Shortlisted',
        interviewDate: '2026-03-05T10:00:00.000Z',
    },
    {
        id: 4,
        jobTitle: 'Backend Engineer',
        company: 'Razorpay',
        location: 'Bangalore',
        type: 'Full-Time',
        salary: '₹15–22 LPA',
        appliedDate: '2026-02-14T11:00:00.000Z',
        status: 'Under Review',
        interviewDate: null,
    },
    {
        id: 5,
        jobTitle: 'Data Science Intern',
        company: 'Amazon',
        location: 'Chennai',
        type: 'Internship',
        salary: '₹60,000/mo',
        appliedDate: '2026-02-18T09:00:00.000Z',
        status: 'Rejected',
        interviewDate: null,
    },
    {
        id: 8,
        jobTitle: 'Software Dev Intern',
        company: 'Microsoft',
        location: 'Hyderabad',
        type: 'Internship',
        salary: '₹80,000/mo',
        appliedDate: '2026-02-22T14:00:00.000Z',
        status: 'Interview Scheduled',
        interviewDate: '2026-03-08T14:00:00.000Z',
    },
    {
        id: 12,
        jobTitle: 'React Developer',
        company: 'CRED',
        location: 'Bangalore',
        type: 'Full-Time',
        salary: '₹16–22 LPA',
        appliedDate: '2026-02-27T10:00:00.000Z',
        status: 'Applied',
        interviewDate: null,
    },
];

export function ApplicationsProvider({ children }) {
    const [applications, setApplications] = useState(SEED);

    /** Add a job — no-op if already applied */
    const addApplication = (job) => {
        setApplications(prev => {
            if (prev.find(a => a.id === job.id)) return prev;
            return [
                {
                    id: job.id,
                    jobTitle: job.title,
                    company: job.company,
                    location: job.location,
                    type: job.type,
                    salary: job.salary,
                    appliedDate: new Date().toISOString(),
                    status: 'Applied',
                    interviewDate: null,
                },
                ...prev,
            ];
        });
    };

    /** Remove an application */
    const removeApplication = (id) =>
        setApplications(prev => prev.filter(a => a.id !== id));

    /** Update status (for future recruiter / admin use) */
    const updateStatus = (id, status) =>
        setApplications(prev =>
            prev.map(a => a.id === id ? { ...a, status } : a)
        );

    /** Check if a job has been applied to */
    const isApplied = (id) => applications.some(a => a.id === id);

    return (
        <ApplicationsContext.Provider value={{
            applications, addApplication, removeApplication, updateStatus, isApplied,
        }}>
            {children}
        </ApplicationsContext.Provider>
    );
}

export function useApplications() {
    const ctx = useContext(ApplicationsContext);
    if (!ctx) throw new Error('useApplications must be inside ApplicationsProvider');
    return ctx;
}
