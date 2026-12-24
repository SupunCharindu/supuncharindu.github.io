import { useEffect, useState } from 'react'
import { links } from '../content/site.js'
import Logo from '../intro/Logo.jsx'

export default function Header({ logoRef, page }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = (event) => event.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="header">
      <a href="/" className="header-logo" aria-label="Supun Fernando, home">
        <Logo ref={logoRef} width="100%" />
      </a>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="menu" aria-label="Main" className={open ? 'nav is-open' : 'nav'}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            aria-current={link.href === `/${page}/` ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
