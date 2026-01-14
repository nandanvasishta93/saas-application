export default function CompaniesSection() {
  const companies = [
    'Smile',
    'Urban',
    'natural',
    'WAVE',
    'HAPPY',
    'Alisa'
  ]

  return (
    <section className="px-16 py-32 text-center bg-neutral-900/40">
      <h2 className="text-4xl md:text-5xl font-bold mb-16">
        Companies we Worked <br /> With in Since 2015
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        {companies.map((name, i) => (
          <div
            key={i}
            className="w-40 h-20 bg-black rounded-xl flex items-center justify-center text-gray-500 text-xl font-semibold opacity-60 hover:opacity-100 transition"
          >
            {name}
          </div>
        ))}
      </div>
    </section>
  )
}
