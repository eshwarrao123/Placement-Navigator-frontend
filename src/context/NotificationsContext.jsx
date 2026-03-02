import React, { createContext, useContext, useState } from 'react';

/* ═══════════════════════════════════════════════════════
   MOCK NOTIFICATIONS — 14 items across all types
═══════════════════════════════════════════════════════ */
const SEED = [
    {
        id: 1, type: 'success', read: false,
        title: 'Application Shortlisted 🎉',
        message: 'Congratulations! Your application for "React Developer" at CRED has been shortlisted.',
        time: new Date(Date.now() - 2 * 60 * 1000).toISOString(),  // 2 min ago
    },
    {
        id: 2, type: 'info', read: false,
        title: 'Interview Scheduled',
        message: 'Your mock interview with Arjun Mehta (Google) is confirmed for 5 Mar 2026 at 10:00 AM.',
        time: new Date(Date.now() - 15 * 60 * 1000).toISOString(),  // 15 min ago
    },
    {
        id: 3, type: 'warning', read: false,
        title: 'Resume Incomplete',
        message: 'Your resume completeness is at 60%. Add projects and certifications to improve your ranking.',
        time: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    },
    {
        id: 4, type: 'success', read: false,
        title: 'Aptitude Test Passed',
        message: 'You scored 86% on the Quantitative Aptitude test. Great performance!',
        time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 5, type: 'error', read: false,
        title: 'Application Rejected',
        message: 'Your application for "Data Science Intern" at Amazon was not successful this time.',
        time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 6, type: 'info', read: true,
        title: 'New Job Posted',
        message: 'A new "Full Stack Engineer" role at Stripe matches your skill profile. Check it out!',
        time: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 7, type: 'warning', read: true,
        title: 'Upcoming Interview Reminder',
        message: 'Your mock interview with Sneha Iyer is tomorrow at 4:00 PM. Make sure you\'re prepared!',
        time: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 8, type: 'success', read: true,
        title: 'Coding Challenge Completed',
        message: 'You successfully completed "Two Sum" with an optimal O(n) solution. Well done!',
        time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 9, type: 'info', read: true,
        title: 'Profile Viewed',
        message: 'A recruiter from Microsoft viewed your profile. Keep your profile updated!',
        time: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 10, type: 'error', read: true,
        title: 'Interview Cancelled',
        message: 'Your mock interview session with Karan Verma (Flipkart) has been cancelled by the interviewer.',
        time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 11, type: 'success', read: true,
        title: 'Application Submitted',
        message: 'Your application for "React Native Developer" at Swiggy has been submitted successfully.',
        time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 12, type: 'info', read: true,
        title: 'Placement Drive Announced',
        message: 'A new placement drive with top product companies is scheduled for 15 March 2026.',
        time: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 13, type: 'warning', read: true,
        title: 'Skill Gap Detected',
        message: 'Your profile lacks TypeScript skills — 60% of matched jobs require it. Consider upskilling.',
        time: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
        id: 14, type: 'success', read: true,
        title: 'Account Verified',
        message: 'Your student account has been verified. You now have access to all placement features.',
        time: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
];

const NotificationsContext = createContext(null);

export function NotificationsProvider({ children }) {
    const [notifications, setNotifications] = useState(SEED);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markRead = (id) =>
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

    const markAllRead = () =>
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));

    const deleteNotification = (id) =>
        setNotifications(prev => prev.filter(n => n.id !== id));

    const clearAll = () => setNotifications([]);

    return (
        <NotificationsContext.Provider value={{
            notifications,
            unreadCount,
            markRead,
            markAllRead,
            deleteNotification,
            clearAll,
        }}>
            {children}
        </NotificationsContext.Provider>
    );
}

export function useNotifications() {
    const ctx = useContext(NotificationsContext);
    if (!ctx) throw new Error('useNotifications must be used inside NotificationsProvider');
    return ctx;
}
