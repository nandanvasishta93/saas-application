import DashboardLayout from '../components/DashboardLayout'
import StatCard from '../components/StatCard'

export default function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-10">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <StatCard title="Total Users" value="10" />
        <StatCard title="Companies" value="5" />
        <StatCard title="Active Status" value="8" />
      </div>
    </DashboardLayout>
  )
}
