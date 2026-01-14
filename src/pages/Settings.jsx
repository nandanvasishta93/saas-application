import DashboardLayout from '../components/DashboardLayout'
import ThemeToggle from '../components/ThemeToggle'

export default function Settings() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <div className="bg-neutral-900 p-6 rounded-xl max-w-md space-y-4">
        <input
          placeholder="Full Name"
          className="w-full px-4 py-2 bg-neutral-800 rounded-lg"
        />
        <input
          placeholder="Email"
          className="w-full px-4 py-2 bg-neutral-800 rounded-lg"
        />

        <ThemeToggle />
      </div>
    </DashboardLayout>
  )
}
