'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { sections, linkFor } from '../data/navigation'
import './Navbar.css'
import logo from '../assets/jofrez-logo.png'

export default function Navbar({ orderUrl, phone, page }) {
  const header = useRef(null)
  const toggle = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState(page === 'home' ? 'top' : page)

  useEffect(() => {
    if (!expanded) return

    const desktop = window.matchMedia('(min-width: 741px)')
    function close() {
      setExpanded(false)
    }
    function dismiss(event) {
      if (!header.current.contains(event.target)) close()
    }
    function handleKey(event) {
      if (event.key === 'Escape') {
        close()
        toggle.current.focus()
      }
    }

    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', handleKey)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', handleKey)
    }
  }, [expanded])

  useEffect(() => {
    if (page !== 'home') return
    const targets = sections.map(({ id }) => document.getElementById(id)).filter(Boolean)
    // The browser may try to follow a shared section link before React mounts.
    const initial = targets.find(el => '#' + el.id === window.location.hash)
    if (initial && window.scrollY === 0) initial.scrollIntoView({ behavior: 'instant' })

    function updateActive() {
      // Next may detach the header during a route change before effect cleanup.
      if (!header.current) return
      const marker = header.current.getBoundingClientRect().bottom + 28
      const remaining = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
      // The last sections can share the same scroll position on tall screens.
      if (remaining <= 2 && window.scrollY > 0) {
        const selected = targets.find(el => '#' + el.id === window.location.hash)
        setActive(selected && selected.getBoundingClientRect().top >= marker - 32 ? selected.id : 'about')
        return
      }
      const target = targets.findLast(el => {
        const threshold = el.id === 'gallery' ? Math.max(marker, window.innerHeight * 0.45) : marker
        return el.getBoundingClientRect().top <= threshold
      })
      setActive(target?.id ?? 'top')
    }

    updateActive()
    window.addEventListener('hashchange', updateActive)
    window.addEventListener('scroll', updateActive)
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('hashchange', updateActive)
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [page])

  return (
    <header className="site-header" ref={header}>
      <nav className="navbar" aria-label="Main" onClick={event => {
        if (event.target.closest('a')) setExpanded(false)
      }}>
        <a className="brand" href={linkFor('top', page)}>
          <Image src={logo} alt="Jofrez Food House" />
        </a>
        <button type="button" className="nav-toggle" ref={toggle}
          aria-expanded={expanded} aria-controls="nav-links"
          aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          onClick={() => setExpanded(!expanded)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={expanded ? 'M5 5L19 19M5 19L19 5' : 'M3 5H21M3 12H21M3 19H21'} />
          </svg>
        </button>
        <div className="nav-links" id="nav-links">
          {sections.map(({ id, label }) => (
            <a key={id} href={linkFor(id, page)} aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
          <a className="mobile-call" href={phone}>Call Us</a>
        </div>
        <div className="nav-actions">
          <a className="call-link" href={phone} aria-label="Call Us">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 3h3l2 5-2.5 2.5a15 15 0 0 0 6 6L16 14l5 2v3a2 2 0 0 1-2 2C10.2 20.4 3.6 13.8 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            <span>Call Us</span>
          </a>
          <a className="button" href={orderUrl} aria-label="Order Now on Facebook">
            Order Now <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  )
}
