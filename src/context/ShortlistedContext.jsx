import React, { createContext, useContext, useState } from 'react';

const SEED = [
    {
        id: 1, name: 'Arjun Sharma', branch: 'Computer Science', cgpa: 9.1, gradYear: 2025,
        skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Python'], hasResume: true,
        matchPct: 100, status: 'Shortlisted', interview: null, interviewStatus: null,
        jobTitle: 'React Developer',
    },
    {
        id: 4, name: 'Sneha Iyer', branch: 'Computer Science', cgpa: 9.4, gradYear: 2025,
        skills: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'Kubernetes'], hasResume: true,
        matchPct: 25, status: 'Interview Scheduled', jobTitle: 'Backend Engineer',
        interview: { date: '2026-03-10', time: '10:00', mode: 'Online' },
        interviewStatus: 'Scheduled',
    },
    {
        id: 8, name: 'Meera Krishnan', branch: 'Data Science', cgpa: 9.2, gradYear: 2025,
        skills: ['Python', 'R', 'Machine Learning', 'TensorFlow', 'SQL', 'Tableau'], hasResume: true,
        matchPct: 50, status: 'Interview Scheduled', jobTitle: 'ML Intern',
        interview: { date: '2026-03-05', time: '14:00', mode: 'Offline' },
        interviewStatus: 'Completed',
    },
    {
        id: 13, name: 'Rahul Bose', branch: 'Computer Science', cgpa: 8.5, gradYear: 2024,
        skills: ['Go', 'Kubernetes', 'Docker', 'AWS', 'Microservices'], hasResume: true,
        matchPct: 25, status: 'Interview Scheduled', jobTitle: 'DevOps Engineer',
        interview: { date: '2026-03-12', time: '11:30', mode: 'Online' },
        interviewStatus: 'Scheduled',
    },
    {
        id: 7, name: 'Vikram Singh', branch: 'Computer Science', cgpa: 8.8, gradYear: 2024,
        skills: ['Python', 'Django', 'PostgreSQL', 'Redis', 'AWS'], hasResume: true,
        matchPct: 75, status: 'Interview Scheduled', jobTitle: 'Full-Stack Developer',
        interview: { date: '2026-03-15', time: '15:00', mode: 'Online' },
        interviewStatus: 'Cancelled',
    },
];

const ShortlistedContext = createContext(null);

export function ShortlistedProvider({ children }) {
    const [shortlisted, setShortlisted] = useState(SEED);

    const addToShortlist = (candidate) => {
        setShortlisted(prev => {
            if (prev.find(s => s.id === candidate.id)) return prev;
            return [...prev, { ...candidate, status: 'Shortlisted', interview: null, interviewStatus: null, jobTitle: 'Open Position' }];
        });
    };

    const removeFromShortlist = (id) => setShortlisted(prev => prev.filter(s => s.id !== id));

    const updateStatus = (id, status) =>
        setShortlisted(prev => prev.map(s => s.id === id ? { ...s, status } : s));

    const saveInterview = (id, interview) =>
        setShortlisted(prev => prev.map(s =>
            s.id === id ? { ...s, status: 'Interview Scheduled', interview, interviewStatus: 'Scheduled' } : s
        ));

    const updateInterviewStatus = (id, interviewStatus) =>
        setShortlisted(prev => prev.map(s => s.id === id ? { ...s, interviewStatus } : s));

    const rescheduleInterview = (id, interview) =>
        setShortlisted(prev => prev.map(s =>
            s.id === id ? { ...s, interview, interviewStatus: 'Scheduled' } : s
        ));

    const isShortlisted = (id) => !!shortlisted.find(s => s.id === id);

    return (
        <ShortlistedContext.Provider value={{
            shortlisted, addToShortlist, removeFromShortlist,
            updateStatus, saveInterview, isShortlisted,
            updateInterviewStatus, rescheduleInterview,
        }}>
            {children}
        </ShortlistedContext.Provider>
    );
}

export const useShortlisted = () => useContext(ShortlistedContext);
