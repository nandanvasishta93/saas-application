export default function CTA() {
  return (
    <section className="px-16 py-24 grid md:grid-cols-2 gap-10">
      <div className="p-12 rounded-3xl bg-gradient-to-br from-pink-400 to-purple-500">
        <h3 className="text-3xl font-bold mb-4">
          We're here to guide and help you at all times
        </h3>
        <p className="mb-6">
          A good design is not only aesthetically pleasing.
        </p>
        <button className="bg-black px-6 py-3 rounded-lg">
          Download
        </button>
      </div>

      <div className="p-12 rounded-3xl bg-neutral-900">
        <h3 className="text-3xl font-bold mb-4">
          We're here to guide and help you at all times
        </h3>
        <p className="mb-6 text-gray-400">
          A good design is not only aesthetically pleasing.
        </p>
        <button className="bg-gradient-to-r from-pink-400 to-purple-500 px-6 py-3 rounded-lg">
          Download
        </button>
      </div>
    </section>
  )
}
