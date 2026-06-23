import { Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuthStore } from './store/authStore'
import { useThemeStore } from './store/themeStore'
import { useLanguageStore } from './store/languageStore'

// Public pages
import Landing from './pages/public/Landing'
import Jobs from './pages/public/Jobs'
import JobDetail from './pages/public/JobDetail'
import Login from './pages/public/Login'
import Register from './pages/public/Register'
import Contact from './pages/public/Contact'

// Candidate pages
import CandidateDashboard from './pages/candidate/Dashboard'
import ProfileSetup from './pages/candidate/ProfileSetup'
import Applications from './pages/candidate/Applications'

// Enterprise pages
import EnterpriseDashboard from './pages/enterprise/Dashboard'

// Staff pages
import StaffDashboard from './pages/staff/Dashboard'

// Admin pages
import AdminDashboard from './pages/admin/Dashboard'
import AdminCandidates from './pages/admin/Candidates'
import AdminEnterprises from './pages/admin/Enterprises'
import AdminCandidateRequests from './pages/admin/CandidateRequests'
import AdminCompanyRequests from './pages/admin/CompanyRequests'
import AdminInterviews from './pages/admin/Interviews'
import AdminJobOffers from './pages/admin/JobOffers'

// Protected route wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, initialized } = useAuthStore()

  // Wait until store has loaded from localStorage
  if (!initialized) return null

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  const initAuth = useAuthStore((state) => state.init)
  const initTheme = useThemeStore((state) => state.init)
  const initLanguage = useLanguageStore((state) => state.init)

  useEffect(() => {
    initAuth()
    initTheme()
    initLanguage()
  }, [initAuth, initTheme, initLanguage])

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/jobs/:id" element={<JobDetail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/contact" element={<Contact />} />

      {/* Candidate routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/setup"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <ProfileSetup />
          </ProtectedRoute>
        }
      />
      <Route
        path="/applications"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <Applications />
          </ProtectedRoute>
        }
      />

      {/* Enterprise routes */}
      <Route
        path="/enterprise/dashboard"
        element={
          <ProtectedRoute allowedRoles={['enterprise']}>
            <EnterpriseDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/enterprise/*"
        element={
          <ProtectedRoute allowedRoles={['enterprise']}>
            <EnterpriseDashboard />
          </ProtectedRoute>
        }
      />

      {/* Staff routes */}
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute allowedRoles={['staff']}>
            <StaffDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/staff/*"
        element={
          <ProtectedRoute allowedRoles={['staff']}>
            <StaffDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin routes */}
      <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/candidates" element={<ProtectedRoute allowedRoles={['admin']}><AdminCandidates /></ProtectedRoute>} />
      <Route path="/admin/enterprises" element={<ProtectedRoute allowedRoles={['admin']}><AdminEnterprises /></ProtectedRoute>} />
      <Route path="/admin/candidate-requests" element={<ProtectedRoute allowedRoles={['admin']}><AdminCandidateRequests /></ProtectedRoute>} />
      <Route path="/admin/company-requests" element={<ProtectedRoute allowedRoles={['admin']}><AdminCompanyRequests /></ProtectedRoute>} />
      <Route path="/admin/interviews" element={<ProtectedRoute allowedRoles={['admin']}><AdminInterviews /></ProtectedRoute>} />
      <Route path="/admin/job-offers" element={<ProtectedRoute allowedRoles={['admin']}><AdminJobOffers /></ProtectedRoute>} />
      <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
