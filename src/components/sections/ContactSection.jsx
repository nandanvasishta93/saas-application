export default function ContactSection() {
  return (
    <section className="relative px-16 py-40 overflow-hidden">

      {/* FLOATING BLURS */}
      <div className="absolute top-10 left-20 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/3 w-32 h-32 bg-white/10 rounded-full blur-3xl" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

        {/* LEFT: WIREFRAME GLOBE */}
        <div className="relative w-[520px] h-[520px] mx-auto">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-white/10"
              style={{ transform: `scale(${1 - i * 0.07})` }}
            />
          ))}

          {[...Array(12)].map((_, i) => (
            <div
              key={`v-${i}`}
              className="absolute inset-0 border-l border-white/10"
              style={{
                transform: `rotate(${i * 15}deg)`
              }}
            />
          ))}
        </div>

        {/* RIGHT: FORM */}
        <div>
          <h2 className="text-5xl font-bold mb-6">Get In Touch</h2>

          <p className="text-gray-400 max-w-md mb-12">
            A good design is not only aesthetically pleasing, but also
            functional. It should be able to solve the problem
          </p>

          <form className="space-y-6 max-w-md">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-6 py-4 rounded-xl bg-neutral-900 outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="text"
              placeholder="Name"
              className="w-full px-6 py-4 rounded-xl bg-neutral-900 outline-none focus:ring-2 focus:ring-purple-500"
            />

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full px-6 py-4 rounded-xl bg-neutral-900 outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />

            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 hover:opacity-90 transition"
            >
              Get in Touch
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
