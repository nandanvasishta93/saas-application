export default function UserModal({ user, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
      <div className="bg-neutral-900 p-6 rounded-xl w-96">
        <h3 className="text-xl font-bold mb-4">{user.name}</h3>
        <p>Email: {user.email}</p>
        <p>Company: {user.company.name}</p>

        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  )
}
