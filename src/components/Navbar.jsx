import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const [isAuth, setIsAuth] = useState(
    !!localStorage.getItem('token')
  )

  // 🔁 Re-check auth on route change
  useEffect(() => {
    setIsAuth(!!localStorage.getItem('token'))
  }, [location.pathname])

  const logout = () => {
    localStorage.removeItem('token')
    setIsAuth(false)
    navigate('/login')
  }

  return (
    <nav className="flex items-center justify-between px-16 py-8">
      {/* LOGO */}
      <Link to="/" className="text-xl font-semibold">
        Squid
      </Link>

      {/* LINKS */}
      <div className="flex items-center gap-6">
        <Link to="/" className="text-gray-400 hover:text-white">
          Home
        </Link>

        {!isAuth && (
          <>
            <Link to="/login" className="text-gray-400 hover:text-white">
              Login
            </Link>

            <Link to="/signup" className="text-gray-400 hover:text-white">
              Signup
            </Link>

            <Link
              to="/cta"
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-pink-400 to-purple-500"
            >
              Download Template
            </Link>
          </>
        )}

        {isAuth && (
          <>
            <Link to="/dashboard" className="text-gray-400 hover:text-white">
              Dashboard
            </Link>

            <Link to="/users" className="text-gray-400 hover:text-white">
              Users
            </Link>

            <Link to="/settings" className="text-gray-400 hover:text-white">
              Settings
            </Link>

            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        )}

        {/* 🌗 THEME TOGGLE */}
        <ThemeToggle />
      </div>
    </nav>
  )
}
