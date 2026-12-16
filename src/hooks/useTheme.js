import { useEffect, useState } from 'react'

const getInitialTheme = () => {
  const saved = localStorage.getItem('portfolio-theme')
  return saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
}

export default function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])
  return { theme, toggleTheme: () => setTheme((current) => current === 'dark' ? 'light' : 'dark') }
}
