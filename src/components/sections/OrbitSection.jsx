export default function OrbitSection() {
  return (
    <section className="relative px-16 py-40 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-20">

        {/* ORBIT GRAPHIC */}
        <div className="relative w-[500px] h-[500px] mx-auto">

          {/* ORBIT RINGS */}
          {[1, 2, 3, 4].map(i => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-white/10"
              style={{ transform: `scale(${i * 0.25})` }}
            />
          ))}

          {/* CENTER LOGO */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-neutral-900 flex items-center justify-center">
              <span className="text-3xl font-bold">∞</span>
            </div>
          </div>

          {/* ORBIT ICONS */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
            ✱
          </div>

          <div className="absolute right-10 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
            M
          </div>

          <div className="absolute bottom-16 left-20 w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
            W
          </div>

          {/* GLOW DOTS */}
          {[{ t: 40, l: 80 }, { t: 120, r: 60 }, { b: 80, r: 120 }].map(
            (pos, i) => (
              <div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 blur-sm"
                style={pos}
              />
            )
          )}
        </div>

        {/* TEXT CONTENT */}
        <div>
          <h2 className="text-5xl font-bold leading-tight mb-6">
            We're here to <br />
            guide and help <br />
            you at all times
          </h2>

          <p className="text-gray-400 max-w-md mb-10">
            A good design is not only aesthetically pleasing, but also
            functional. It should be able to solve the problem
          </p>

          <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 hover:opacity-90 transition">
            Download
          </button>
        </div>
      </div>
    </section>
  )
}
