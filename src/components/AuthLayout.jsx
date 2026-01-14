export default function AuthLayout({ title, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-full max-w-md bg-neutral-900 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">{title}</h2>
        {children}
      </div>
    </div>
  )
}
