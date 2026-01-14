export default function Pricing() {
  const plans = [
    { name: 'Silver', price: 40 },
    { name: 'Golden', price: 70 },
    { name: 'Premium', price: 120 }
  ]

  return (
    <section className="px-16 py-24">
      <h2 className="text-4xl font-bold mb-14">Pricing</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map(p => (
          <div
            key={p.name}
            className="bg-neutral-900 p-8 rounded-2xl"
          >
            <h3 className="text-xl font-semibold mb-6">
              {p.name} Package
            </h3>

            <ul className="text-gray-400 space-y-3 mb-10">
              <li>✔ 100+ Free Templates</li>
              <li>✔ 10 Team Members</li>
              <li>✔ Priority Support</li>
            </ul>

            <div className="flex justify-between items-center">
              <span className="text-3xl font-bold">
                ${p.price}
                <span className="text-sm text-gray-400">/mo</span>
              </span>

              <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-pink-400 to-purple-500">
                Signup Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
