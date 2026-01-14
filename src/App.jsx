import { Routes, Route } from 'react-router-dom'

/* PUBLIC PAGES */
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import IconsPage from './pages/IconsPage'
import PricingPage from './pages/PricingPage'
import FAQPage from './pages/FAQPage'
import CTAPage from './pages/CTAPage'

/* PROTECTED PAGES */
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Settings from './pages/Settings'
import ProtectedRoute from './routes/ProtectedRoute'

export default function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route path="/icons" element={<IconsPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/cta" element={<CTAPage />} />

      {/* PROTECTED ROUTES */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/users"
        element={
          <ProtectedRoute>
            <Users />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* FALLBACK */}
      <Route
        path="*"
        element={
          <div className="text-white p-20 text-3xl">
            404 – Page Not Found
          </div>
        }
      />
    </Routes>
  )
}
