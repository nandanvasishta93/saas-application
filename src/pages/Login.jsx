import { useNavigate, Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

export default function Login() {
  const navigate = useNavigate()

  const handleLogin = e => {
    e.preventDefault()
    localStorage.setItem('token', 'fake-auth-token')
    navigate('/') // ✅ redirect to HOME
  }

  return (
    <AuthLayout title="Login">
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          required
          placeholder="Email"
          className="w-full px-4 py-3 rounded-lg bg-neutral-800 outline-none"
        />
        <input
          type="password"
          required
          placeholder="Password"
          className="w-full px-4 py-3 rounded-lg bg-neutral-800 outline-none"
        />

        <button className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-400 to-purple-500">
          Login
        </button>

        <p className="text-center text-gray-400">
          Don’t have an account?{' '}
          <Link to="/signup" className="text-purple-400">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
