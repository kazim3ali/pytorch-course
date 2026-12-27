import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { ThemeToggle } from './ThemeToggle'

const nav = [
  ['/lessons', 'Lessons'],
  ['/demos', 'Demos'],
  ['/cheat-sheet', 'Cheat sheet'],
  ['/glossary', 'Glossary'],
  ['/progress', 'Progress'],
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    setOpen(false)
    // Move focus to the new page so keyboard and screen-reader users follow along.
    if (first.current) first.current = false
    else main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap site-header__row">
          <Link to="/" className="wordmark" aria-label="Forward Pass, home">
            <svg viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">
              <path d="M2 6h24m-5-4 5 4-5 4" className="mark-fwd" />
              <path d="M28 16H8" className="mark-back" />
            </svg>
            Forward Pass
          </Link>
          <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Main">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to}>{label}</NavLink>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="wrap loading" role="status">Loading…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="wrap site-footer__row">
          <p>Free and open source under the MIT licence. Not affiliated with the PyTorch Foundation.</p>
          <Link to="/about">About and references</Link>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  )
}
