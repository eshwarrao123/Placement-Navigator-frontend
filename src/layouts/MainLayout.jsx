import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../components/Sidebar.css';

/**
 * MainLayout — wraps authenticated/dashboard-style pages
 * that need a sticky navbar and a persistent sidebar.
 */
export default function MainLayout({ children, showSidebar = true }) {
    return (
        <div className="app-shell">
            <Navbar />
            <div className="page-wrapper">
                {showSidebar && <Sidebar />}
                <main className="main-content">
                    {children}
                </main>
            </div>
        </div>
    );
}
