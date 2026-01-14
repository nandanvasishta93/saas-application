export default function StatCard({ title, value }) {
  return (
    <div className="bg-neutral-900 rounded-xl p-6">
      <p className="text-gray-400 mb-2">{title}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  )
}
