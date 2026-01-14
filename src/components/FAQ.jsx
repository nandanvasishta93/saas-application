import { useState } from 'react'

function Item({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-neutral-900 rounded-lg">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between px-6 py-4"
      >
        <span>{q}</span>
        <span>{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="px-6 pb-4 text-gray-400">
          {a}
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  return (
    <section className="px-16 py-24">
      <h2 className="text-4xl font-bold mb-10">
        Frequently Asked Questions
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Item q="How to use this template?" a="You can easily customize it." />
        <Item q="What are your shipping rates?" a="Digital product, no shipping." />
        <Item q="What is your refund policy?" a="7-day refund available." />
        <Item q="How promote the product?" a="Use social platforms." />
      </div>
    </section>
  )
}
