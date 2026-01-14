import { useNavigate, Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

export default function Signup() {
  const navigate = useNavigate()

  const handleSignup = e => {
    e.preventDefault()
    localStorage.setItem('token', 'fake-auth-token')
    navigate('/dashboard')
  }

  return (
    <AuthLayout title="Create Account">
      <form onSubmit={handleSignup} className="space-y-4">
        <input
          type="text"
          required
          placeholder="Full Name"
          className="w-full px-4 py-3 rounded-lg bg-neutral-800 outline-none"
        />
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
          Sign Up
        </button>

        <p className="text-center text-gray-400">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
