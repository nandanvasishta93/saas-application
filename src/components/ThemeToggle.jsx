import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'dark'
  )

  useEffect(() => {
    const root = document.documentElement // 👈 html tag

    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }

    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="w-10 h-10 rounded-full flex items-center justify-center
                 bg-neutral-200 dark:bg-neutral-800
                 text-black dark:text-white
                 hover:scale-105 transition"
      title="Toggle Theme"
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  )
}
