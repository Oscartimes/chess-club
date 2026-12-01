import { useEffect, useState } from 'react'
import { club } from '../content.js'

const links = [
  { href: '#about', label: 'About' },
  { href: '#training', label: 'Training' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#competitions', label: 'Competitions' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header id="top" className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top">
          {club.name}
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="site-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? 'Close menu' : 'Menu'}
        </button>
        <nav
          id="site-nav"
          className={`site-nav${isOpen ? ' is-open' : ''}`}
          aria-label="Main"
        >
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary nav-cta" href="#join" onClick={closeMenu}>
            Join
          </a>
        </nav>
      </div>
    </header>
  )
}
