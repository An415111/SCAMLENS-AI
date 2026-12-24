import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';

import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { ScanHistoryProvider } from './context/ScanHistoryContext';

import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ToastContainer';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import MessageScannerPage from './pages/MessageScannerPage';
import UrlCheckerPage from './pages/UrlCheckerPage';
import EmailAnalyzerPage from './pages/EmailAnalyzerPage';
import AssistantPage from './pages/AssistantPage';
import ScanHistoryPage from './pages/ScanHistoryPage';
import SafetyAcademyPage from './pages/SafetyAcademyPage';
import SettingsPage from './pages/SettingsPage';
import PrivacyAboutPage from './pages/PrivacyAboutPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <ScanHistoryProvider>
            <BrowserRouter>
              <Routes>
                {/* Public Routes */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/about" element={<PrivacyAboutPage />} />
                  <Route path="/privacy" element={<Navigate to="/about#privacy" replace />} />
                </Route>

                {/* App Workspace Routes (Scanners, Assistant & Academy open to guests!) */}
                <Route element={<DashboardLayout />}>
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/scanner" element={<Navigate to="/scanner/message" replace />} />
                  <Route path="/scanner/message" element={<MessageScannerPage />} />
                  <Route path="/scanner/url" element={<UrlCheckerPage />} />
                  <Route path="/scanner/email" element={<EmailAnalyzerPage />} />
                  <Route path="/assistant" element={<AssistantPage />} />
                  <Route path="/academy" element={<SafetyAcademyPage />} />
                  <Route
                    path="/history"
                    element={
                      <ProtectedRoute>
                        <ScanHistoryPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/settings"
                    element={
                      <ProtectedRoute>
                        <SettingsPage />
                      </ProtectedRoute>
                    }
                  />
                </Route>

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              <ToastContainer />
            </BrowserRouter>
          </ScanHistoryProvider>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
