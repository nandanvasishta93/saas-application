export default function Testimonials() {
  return (
    <section className="px-16 py-24">
      <h2 className="text-4xl font-bold text-center mb-14">
        Testimonials
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="p-8 rounded-2xl bg-neutral-900"
          >
            <p className="text-gray-300 mb-6">
              Designers need to have a strong understanding of the
              principles of design in order to create effective
              solutions.
            </p>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Jane Doe</p>
                <p className="text-sm text-gray-400">
                  CEO of Inkyy.com
                </p>
              </div>

              <div className="text-yellow-400">★★★★★</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
