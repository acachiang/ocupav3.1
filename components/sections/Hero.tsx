'use client'
import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { SITE_META } from '@/lib/constants'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-label', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero-title-line', { y: 60, opacity: 0, duration: 0.8, stagger: 0.12 }, '-=0.3')
        .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.7 }, '-=0.4')
        .from('.hero-ctas', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
        .from('.hero-scroll-hint', { opacity: 0, duration: 0.6 }, '-=0.2')
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative min-h-[100dvh] flex flex-col pt-[72px] overflow-hidden bg-white"
    >
      {/* Background: split layout */}
      <div className="absolute inset-0 flex">
        <div className="w-full lg:w-1/2 bg-white" />
        <div className="hidden lg:block lg:w-1/2 relative">
          {/* Image placeholder */}
          <div
            className="absolute inset-0 img-placeholder"
            style={{
              background: 'linear-gradient(135deg, #f4f4f5 0%, #e4e4e7 50%, #d4d4d8 100%)',
            }}
          >
            {/* Placeholder visual cue */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-gray-400 select-none">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mb-3 opacity-40"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span className="text-xs font-medium tracking-widest uppercase opacity-40">
                Imagen principal
              </span>
            </div>
            {/* Red accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-red" />
          </div>
        </div>
      </div>

      {/* Mobile image placeholder */}
      <div className="relative lg:hidden w-full h-56 sm:h-72 img-placeholder border-b-4 border-brand-red">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-gray-400 select-none">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mb-2 opacity-40"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          <span className="text-xs font-medium tracking-widest uppercase opacity-40">
            Imagen principal
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center max-w-7xl mx-auto px-5 md:px-8 w-full py-12 lg:py-0">
        <div className="w-full lg:w-1/2 lg:pr-16">

          {/* Label */}
          <div className="hero-label flex items-center gap-2 mb-6">
            <div className="h-0.5 w-8 bg-brand-red" />
            <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
              Organización Ciudadana · Mexicali
            </span>
          </div>

          {/* Title */}
          <h1 className="mb-6" style={{ lineHeight: 1.05 }}>
            <span
              className="hero-title-line block font-black text-brand-black"
              style={{
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                letterSpacing: '-0.035em',
              }}
            >
              Mejores
            </span>
            <span
              className="hero-title-line block font-black"
              style={{
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                letterSpacing: '-0.035em',
                color: 'var(--brand-red)',
              }}
            >
              Ciudadanos,
            </span>
            <span
              className="hero-title-line block font-black text-brand-black"
              style={{
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                letterSpacing: '-0.035em',
              }}
            >
              Mejores
            </span>
            <span
              className="hero-title-line block font-black text-brand-black"
              style={{
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                letterSpacing: '-0.035em',
              }}
            >
              Gobiernos.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="hero-subtitle text-brand-gray-600 leading-relaxed mb-10 max-w-md"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)' }}
          >
            {SITE_META.subtitle}
          </p>

          {/* CTAs */}
          <div className="hero-ctas flex flex-col sm:flex-row gap-3">
            <a href="#participa" className="btn-red btn-magnetic text-base">
              <span>{SITE_META.ctaPrimary}</span>
              <ArrowRight size={16} className="relative z-10" />
            </a>
            <a href="#ruta-2027" className="btn-outline btn-magnetic text-base">
              <span>{SITE_META.ctaSecondary}</span>
            </a>
          </div>

          {/* Stats strip */}
          <div className="mt-12 pt-8 border-t border-brand-gray-200 flex gap-8 flex-wrap">
            {[
              { value: '47K+', label: 'Ciudadanos' },
              { value: '2027', label: 'Meta electoral' },
              { value: '8', label: 'Distritos' },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="font-black text-brand-black"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.03em' }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-brand-gray-500 font-medium tracking-wide uppercase mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint relative z-10 flex justify-center pb-8 lg:pb-10">
        <a
          href="#contador"
          className="flex flex-col items-center gap-1.5 text-brand-gray-400 hover:text-brand-red transition-colors"
          aria-label="Scroll hacia abajo"
        >
          <span className="text-xs tracking-widest uppercase font-medium">Conoce más</span>
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </div>
    </section>
  )
}
