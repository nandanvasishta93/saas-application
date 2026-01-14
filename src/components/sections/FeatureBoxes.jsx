export default function FeatureBoxes() {
  const features = [
    { id: 1, highlight: false },
    { id: 2, highlight: false },
    { id: 3, highlight: true },
    { id: 4, highlight: false },
    { id: 5, highlight: false },
    { id: 6, highlight: false }
  ]

  return (
    <section className="px-16 py-32">
      {/* HEADER */}
      <h2 className="text-4xl font-bold mb-4">Feature Boxes</h2>
      <p className="text-gray-400 max-w-xl mb-20">
        A good design is not only aesthetically pleasing, but also
        functional. It should be able to solve the problem
      </p>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {features.map(f => (
          <div
            key={f.id}
            className="bg-neutral-900 rounded-3xl p-10 text-center hover:bg-neutral-800 transition"
          >
            {/* ICON */}
            <div
              className={`mx-auto mb-8 w-20 h-20 rounded-2xl flex items-center justify-center
              ${
                f.highlight
                  ? 'bg-gradient-to-br from-pink-400 to-purple-500'
                  : 'bg-neutral-800'
              }`}
            >
              {/* ICON PLACEHOLDER */}
              <div className="w-8 h-8 border-2 border-white rounded-md" />
            </div>

            {/* TITLE */}
            <h3 className="text-xl font-semibold mb-4">
              Fully Customizable
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-400 text-sm leading-relaxed">
              A good design is not only aesthetically pleasing, but
              also functional. It should be able to solve the problem
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
