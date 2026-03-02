import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';

// Public pages
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';

// Protected dashboard pages
import StudentDashboard from '../pages/student/StudentDashboard';
import StudentProfile from '../pages/student/StudentProfile';
import StudentResume from '../pages/student/StudentResume';
import StudentJobs from '../pages/student/StudentJobs';
import StudentApplications from '../pages/student/StudentApplications';
import StudentAptitude from '../pages/student/StudentAptitude';
import StudentCoding from '../pages/student/StudentCoding';
import StudentMockInterviews from '../pages/student/StudentMockInterviews';
import StudentNotifications from '../pages/student/StudentNotifications';
import RecruiterDashboard from '../pages/recruiter/RecruiterDashboard';
import RecruiterCompanyProfile from '../pages/recruiter/RecruiterCompanyProfile';
import RecruiterPostJob from '../pages/recruiter/RecruiterPostJob';
import RecruiterCandidates from '../pages/recruiter/RecruiterCandidates';
import RecruiterShortlisted from '../pages/recruiter/RecruiterShortlisted';
import RecruiterInterviews from '../pages/recruiter/RecruiterInterviews';
import CoordinatorDashboard from '../pages/coordinator/CoordinatorDashboard';
import RecruiterApprovals from '../pages/coordinator/RecruiterApprovals';
import PlacementDrives from '../pages/coordinator/PlacementDrives';
import ApplicationsMonitor from '../pages/coordinator/ApplicationsMonitor';
import PlacementReports from '../pages/coordinator/PlacementReports';
import InternshipTracking from '../pages/coordinator/InternshipTracking';
import AdminDashboard from '../pages/admin/AdminDashboard';
import UserManagement from '../pages/admin/UserManagement';
import RolesPermissions from '../pages/admin/RolesPermissions';
import SystemMonitor from '../pages/admin/SystemMonitor';
import DatabaseManagement from '../pages/admin/DatabaseManagement';
import GlobalAnalytics from '../pages/admin/GlobalAnalytics';

export default function AppRouter() {
    return (
        <Routes>
            {/* ── Public Routes ── */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* ── Protected: Student ── */}
            <Route
                path="/student"
                element={
                    <ProtectedRoute allowedRole="student">
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<StudentDashboard />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="resume" element={<StudentResume />} />
                <Route path="jobs" element={<StudentJobs />} />
                <Route path="applications" element={<StudentApplications />} />
                <Route path="aptitude" element={<StudentAptitude />} />
                <Route path="coding" element={<StudentCoding />} />
                <Route path="mock-interviews" element={<StudentMockInterviews />} />
                <Route path="notifications" element={<StudentNotifications />} />
            </Route>

            {/* ── Protected: Recruiter ── */}
            <Route
                path="/recruiter"
                element={
                    <ProtectedRoute allowedRole="recruiter">
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<RecruiterDashboard />} />
                <Route path="company" element={<RecruiterCompanyProfile />} />
                <Route path="post" element={<RecruiterPostJob />} />
                <Route path="candidates" element={<RecruiterCandidates />} />
                <Route path="interviews" element={<RecruiterInterviews />} />

                {/* Legacy route compatibility mappings if users navigate back */}
                <Route path="company-profile" element={<Navigate to="../company" replace />} />
                <Route path="post-job" element={<Navigate to="../post" replace />} />
                <Route path="shortlisted" element={<Navigate to="../candidates" replace />} />
            </Route>

            {/* ── Protected: Coordinator ── */}
            <Route
                path="/coordinator"
                element={
                    <ProtectedRoute allowedRole="coordinator">
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<CoordinatorDashboard />} />
                <Route path="approvals" element={<RecruiterApprovals />} />
                <Route path="drives" element={<PlacementDrives />} />
                <Route path="reports" element={<PlacementReports />} />

                {/* Legacy route compatibility */}
                <Route path="recruiter-approvals" element={<Navigate to="../approvals" replace />} />
                <Route path="placement-drives" element={<Navigate to="../drives" replace />} />
                <Route path="applications-monitor" element={<ApplicationsMonitor />} />
                <Route path="internships" element={<InternshipTracking />} />
            </Route>

            {/* ── Protected: Admin ── */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute allowedRole="admin">
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="users" element={<UserManagement />} />
                <Route path="roles-permissions" element={<RolesPermissions />} />
                <Route path="monitor" element={<SystemMonitor />} />
                <Route path="database" element={<DatabaseManagement />} />
                <Route path="analytics" element={<GlobalAnalytics />} />

                {/* Legacy route compatibility */}
                <Route path="system-monitor" element={<Navigate to="../monitor" replace />} />
            </Route>

            {/* ── Wildcard: redirect to home ── */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
