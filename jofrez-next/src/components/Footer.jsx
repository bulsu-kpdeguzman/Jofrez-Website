'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, MapPin, Phone } from 'lucide-react'
import logo from '../assets/jofrez-logo.png'
import { branches, directionsUrl } from '../data/branches'
import { phoneLabel } from '../data/contact'
import { sections, linkFor } from '../data/navigation'
import './Footer.css'

function FacebookMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M16 8A8 8 0 1 0 6.75 15.903v-5.59H4.719V8H6.75V6.237c0-2.005 1.194-3.112 3.022-3.112.875 0 1.79.156 1.79.156v1.97h-1.008c-.994 0-1.304.616-1.304 1.249V8h2.219l-.355 2.313H9.25v5.59A8.002 8.002 0 0 0 16 8Z" />
    </svg>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function update() {
      setVisible(window.scrollY > 320)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <a className="back-to-top" href="#top" aria-label="Back to top" title="Back to top"
      data-visible={visible}>
      <ArrowUp aria-hidden="true" size={23} strokeWidth={2.5} />
    </a>
  )
}

export default function Footer({ phone, facebook, page }) {
  return (
    <>
      <footer className="site-footer">
        <div className="wrap footer-columns">
          <div className="footer-brand">
            <a href={linkFor('top', page)}>
              <Image src={logo} alt="Jofrez Food House" />
            </a>
            <p>Freshly cooked Filipino favorites in Navotas and Caloocan.</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <h2>Quick links</h2>
            {sections.filter(link => link.id !== 'top').map(({ id, label }) => (
              <a key={id} href={linkFor(id, page)}>{label}</a>
            ))}
          </nav>
          <div className="footer-contact">
            <h2>Contact us</h2>
            <a href={phone}><Phone size={19} aria-hidden="true" />{phoneLabel}</a>
            <a href={facebook} target="_blank" rel="noopener noreferrer">
              <FacebookMark />Facebook <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-branches">
            <h2>Our branches</h2>
            {branches.map(branch => (
              <a key={branch.name} href={directionsUrl(branch)} target="_blank" rel="noopener noreferrer"
                aria-label={'Directions to Jofrez ' + branch.name}>
                <MapPin size={19} aria-hidden="true" />
                <span><strong>{branch.name}</strong>{branch.address}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-credit">© {new Date().getFullYear()} Jofrez Food House. All rights reserved.</div>
      </footer>
      <BackToTop />
    </>
  )
}
