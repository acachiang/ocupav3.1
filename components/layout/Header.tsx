'use client'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, SITE_META } from '@/lib/constants'
import type { NavLink } from '@/types'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 right-0 z-50 h-[72px]
          transition-all duration-300 ease-in-out
          ${scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.08)]'
            : 'bg-white'
          }
        `}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-full flex items-center justify-between">

          {/* Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2 no-underline"
            aria-label="OCUPA inicio"
          >
            <span
              className="text-2xl font-black tracking-tighter text-brand-black"
              style={{ letterSpacing: '-0.04em' }}
            >
              OC<span className="text-brand-red">U</span>PA
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
            {NAV_LINKS.map((link: NavLink) => (
              <a
                key={link.href}
                href={link.href}
                className="
                  px-4 py-2 text-sm font-600 text-brand-gray-700
                  hover:text-brand-black transition-colors duration-200
                  relative group
                "
                style={{ fontWeight: 600 }}
              >
                {link.label}
                <span
                  className="
                    absolute bottom-1 left-4 right-4 h-[2px] bg-brand-red
                    scale-x-0 group-hover:scale-x-100
                    transition-transform duration-200 origin-left rounded-full
                  "
                />
              </a>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3">
            <a
              href="#participa"
              className="btn-red btn-magnetic hidden sm:inline-flex text-sm"
            >
              <span>{SITE_META.joinCta}</span>
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-brand-gray-100 transition-colors"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {menuOpen ? (
                <X size={22} className="text-brand-black" />
              ) : (
                <Menu size={22} className="text-brand-black" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`
          fixed inset-0 z-40 lg:hidden
          transition-all duration-300
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`
            absolute top-0 right-0 h-full w-80 max-w-[90vw] bg-white
            flex flex-col pt-20 px-6 pb-8
            transition-transform duration-300 ease-out
            ${menuOpen ? 'translate-x-0' : 'translate-x-full'}
            shadow-[-20px_0_60px_rgba(0,0,0,0.12)]
          `}
        >
          <nav className="flex flex-col gap-1 flex-1">
            {NAV_LINKS.map((link: NavLink) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="
                  px-4 py-3.5 text-base font-semibold text-brand-black
                  border-b border-brand-gray-100 hover:text-brand-red
                  transition-colors duration-200
                "
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#participa"
            onClick={() => setMenuOpen(false)}
            className="btn-red btn-magnetic w-full justify-center mt-6"
          >
            <span>{SITE_META.joinCta}</span>
          </a>
        </div>
      </div>
    </>
  )
}
