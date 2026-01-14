export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-40">

      {/* BACKGROUND GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* GRADIENT BLOBS */}
      <div className="absolute -left-40 top-40 w-[500px] h-[500px] bg-pink-400 rounded-full blur-[160px] opacity-40" />
      <div className="absolute -right-40 top-40 w-[500px] h-[500px] bg-purple-500 rounded-full blur-[160px] opacity-40" />

      {/* CONTENT */}
      <div className="relative z-10 text-center">

        {/* TOP BUTTON */}
        <button className="mb-10 px-6 py-2 rounded-lg bg-gradient-to-r from-pink-400 to-purple-500">
          Download Template
        </button>

        {/* HEADING */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Beautiful Landing Page <br /> Design for You
        </h1>

        {/* SUBTEXT */}
        <p className="mt-6 text-gray-400 max-w-xl mx-auto">
          A good design is not only aesthetically pleasing, but also
          functional. It should be able to solve the problem.
        </p>
      </div>

      {/* DASHBOARD MOCKUP */}
      <div className="relative z-10 mt-24 flex justify-center">
        <div className="bg-neutral-900/80 backdrop-blur-xl rounded-[40px] p-10 w-[1100px] max-w-[95%] shadow-2xl">

          <div className="grid grid-cols-3 gap-8">

            {/* LEFT CARD */}
            <div className="bg-neutral-800 rounded-2xl p-6 h-[360px] opacity-70" />

            {/* CENTER CARDS */}
            <div className="flex flex-col gap-6">
              <div className="bg-neutral-800 rounded-2xl h-[170px] flex items-center justify-center">
                {/* DONUT */}
                <div className="w-28 h-28 rounded-full border-[10px] border-purple-400 border-t-pink-400" />
              </div>

              <div className="bg-neutral-800 rounded-2xl h-[170px] flex items-end gap-3 p-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <div
                    key={i}
                    className="w-6 rounded-full bg-gradient-to-t from-pink-400 to-purple-500"
                    style={{ height: `${30 + i * 18}px` }}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="bg-neutral-800 rounded-2xl p-6 h-[360px] space-y-4 opacity-70">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-neutral-700" />
                  <div className="flex-1 h-3 bg-neutral-700 rounded" />
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
