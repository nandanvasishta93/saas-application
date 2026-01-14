import { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../components/DashboardLayout'
import UserModal from '../components/UserModal'

export default function Users() {
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [sortAsc, setSortAsc] = useState(true)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data))
      .finally(() => setLoading(false))
  }, [])

  const filtered = users
    .filter(u =>
      u.name.toLowerCase().includes(query) ||
      u.email.toLowerCase().includes(query)
    )
    .sort((a, b) =>
      sortAsc
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    )

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Users</h1>

      <div className="flex gap-4 mb-6">
        <input
          placeholder="Search name or email"
          onChange={e => setQuery(e.target.value.toLowerCase())}
          className="px-4 py-2 bg-neutral-800 rounded-lg"
        />

        <button
          onClick={() => setSortAsc(!sortAsc)}
          className="px-4 py-2 bg-neutral-800 rounded-lg"
        >
          Sort {sortAsc ? 'A–Z' : 'Z–A'}
        </button>
      </div>

      {loading && <p>Loading...</p>}

      <div className="grid gap-4">
        {filtered.map(u => (
          <div
            key={u.id}
            onClick={() => setSelected(u)}
            className="p-4 bg-neutral-900 rounded-lg cursor-pointer hover:bg-neutral-800"
          >
            <p className="font-semibold">{u.name}</p>
            <p className="text-sm text-gray-400">{u.email}</p>
          </div>
        ))}
      </div>

      {selected && (
        <UserModal user={selected} onClose={() => setSelected(null)} />
      )}
    </DashboardLayout>
  )
}
