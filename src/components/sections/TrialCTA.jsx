export default function TrialCTA() {
  return (
    <section className="px-16 pb-40">
      <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-pink-400 to-purple-500 p-20 flex flex-col md:flex-row items-center justify-between">

        {/* LEFT TEXT */}
        <div className="text-white max-w-xl">
          <p className="opacity-80 mb-4">Love our Our Tool?</p>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
            Fell Free to Join our <br /> 15 Days Free Trial
          </h2>

          <button className="px-8 py-3 rounded-xl bg-black text-white">
            Download Template
          </button>
        </div>

        {/* RIGHT PATTERN */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-30 text-black text-[200px] font-black select-none">
          ◎
        </div>
      </div>
    </section>
  )
}
