import { useEffect, useState } from 'react'

const KEY = 'forward-pass:theme'
const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches

export function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const t = document.documentElement.dataset.theme
    return t ? t === 'dark' : systemDark()
  })

  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const follow = () => {
      if (!document.documentElement.dataset.theme) setDark(mq.matches)
    }
    mq.addEventListener('change', follow)
    return () => mq.removeEventListener('change', follow)
  }, [])

  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* storage blocked: the choice lasts for this visit */
    }
    setDark(!dark)
  }

  return (
    <button className="theme-toggle" onClick={toggle}>
      {dark ? 'Light theme' : 'Dark theme'}
    </button>
  )
}
