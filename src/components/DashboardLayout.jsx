import { Link, useNavigate } from 'react-router-dom'

export default function DashboardLayout({ children }) {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex bg-black text-white">
      <aside className="w-64 bg-neutral-900 p-6 space-y-4">
        <h2 className="text-xl font-bold mb-6">Squid</h2>

        <Link to="/dashboard" className="block hover:text-purple-400">Dashboard</Link>
        <Link to="/users" className="block hover:text-purple-400">Users</Link>
        <Link to="/settings" className="block hover:text-purple-400">Settings</Link>

        <button
          onClick={logout}
          className="mt-10 text-red-400"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  )
}
