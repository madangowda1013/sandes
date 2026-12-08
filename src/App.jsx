import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import Toast from "./components/Toast";

// Public Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import WaterQualityPage, { WaterQualityContent } from "./pages/WaterQualityPage";
import QrReportingPage from "./pages/QrReportingPage";
import ReportIssuePage, { PublicReportPage } from "./pages/citizen/ReportIssueForm";

// Citizen Pages
import CitizenShell from "./pages/citizen/CitizenShell";
import CitizenOverview from "./pages/citizen/CitizenOverview";
import MyComplaints from "./pages/citizen/MyComplaints";
import NotificationsPage from "./pages/citizen/NotificationsPage";
import ProfilePage from "./pages/citizen/ProfilePage";

// Admin Pages
import AdminShell from "./pages/admin/AdminShell";
import AdminOverview from "./pages/admin/AdminOverview";
import ManageComplaints from "./pages/admin/ManageComplaints";
import ManageVillages from "./pages/admin/ManageVillages";
import TestingOfficers from "./pages/admin/TestingOfficers";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import AdminSettings from "./pages/admin/AdminSettings";

// Officer Pages
import OfficerShell from "./pages/officer/OfficerShell";
import OfficerOverview from "./pages/officer/OfficerOverview";
import AssignedSamples from "./pages/officer/AssignedSamples";
import AddTestResults from "./pages/officer/AddTestResults";
import TestingHistory from "./pages/officer/TestingHistory";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RequireRole({ role, children }) {
  const { currentUser } = useApp();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  }

  if (currentUser.role !== role) {
    const home =
      currentUser.role === "admin"
        ? "/admin"
        : currentUser.role === "officer"
        ? "/officer"
        : "/citizen";
    return <Navigate to={home} replace />;
  }

  return children;
}

function ReportRouteResolver() {
  const { currentUser } = useApp();
  const location = useLocation();

  if (currentUser?.role === "citizen") {
    return <Navigate to={`/citizen/report${location.search}`} replace />;
  }
  return <PublicReportPage />;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Toast />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/water-quality" element={<WaterQualityPage />} />
          <Route path="/qr-reporting" element={<QrReportingPage />} />
          <Route path="/report" element={<ReportRouteResolver />} />

          {/* Citizen Dashboard Routes */}
          <Route
            path="/citizen"
            element={
              <RequireRole role="citizen">
                <CitizenShell />
              </RequireRole>
            }
          >
            <Route index element={<CitizenOverview />} />
            <Route path="report" element={<ReportIssuePage />} />
            <Route path="complaints" element={<MyComplaints />} />
            <Route path="water-quality" element={<WaterQualityContent />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Admin Dashboard Routes */}
          <Route
            path="/admin"
            element={
              <RequireRole role="admin">
                <AdminShell />
              </RequireRole>
            }
          >
            <Route index element={<AdminOverview />} />
            <Route path="complaints" element={<ManageComplaints readOnlyMode={true} />} />
            <Route path="manage" element={<ManageComplaints readOnlyMode={false} />} />
            <Route path="villages" element={<ManageVillages />} />
            <Route path="water-quality" element={<WaterQualityContent />} />
            <Route path="officers" element={<TestingOfficers />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Water Testing Officer Dashboard Routes */}
          <Route
            path="/officer"
            element={
              <RequireRole role="officer">
                <OfficerShell />
              </RequireRole>
            }
          >
            <Route index element={<OfficerOverview />} />
            <Route path="assigned" element={<AssignedSamples />} />
            <Route path="add-test" element={<AddTestResults />} />
            <Route path="history" element={<TestingHistory />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
