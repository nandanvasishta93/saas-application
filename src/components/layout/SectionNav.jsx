import { Link } from 'react-router-dom'

const sections = [
  { label: 'Icons', path: '/icons' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'FAQ', path: '/faq' },
  { label: 'CTA', path: '/cta' }
]

export default function SectionNav() {
  return (
    <div className="sticky top-0 z-40 bg-black/60 backdrop-blur border-b border-white/10">
      <div className="px-16 py-4 flex justify-center gap-10 text-sm text-gray-400">
        {sections.map(sec => (
          <Link
            key={sec.path}
            to={sec.path}
            className="hover:text-white transition"
          >
            {sec.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
