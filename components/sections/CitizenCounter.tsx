'use client'
import { useEffect, useRef, useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { COUNTER_DATA } from '@/lib/constants'

export default function CitizenCounter() {
  const sectionRef = useScrollAnimation({
    selector: '.counter-animate',
    y: 30,
    stagger: 0.1,
  }) as React.RefObject<HTMLElement>

  const countRef = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const el = countRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimated) return
          setHasAnimated(true)
          observer.disconnect()

          const target = COUNTER_DATA.current
          const duration = 2200
          const start = performance.now()

          const step = (timestamp: number) => {
            const progress = Math.min((timestamp - start) / duration, 1)
            const ease = 1 - Math.pow(1 - progress, 4)
            const current = Math.floor(ease * target)
            if (el) el.textContent = current.toLocaleString('es-MX')
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        })
      },
      { threshold: 0.4 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [hasAnimated])

  return (
    <section
      id="contador"
      ref={sectionRef}
      className="relative bg-brand-black text-white overflow-hidden py-20 md:py-28"
    >
      {/* Decorative red stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red" />

      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, #ff3131 0%, transparent 50%), radial-gradient(circle at 80% 50%, #da665c 0%, transparent 50%)',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">

        {/* Label */}
        <p
          className="counter-animate text-brand-gray-400 text-sm sm:text-base font-medium tracking-widest uppercase mb-6"
        >
          {COUNTER_DATA.label}
        </p>

        {/* Big number */}
        <div className="counter-animate flex items-end justify-center gap-3 mb-4">
          <span
            ref={countRef}
            className="font-black text-white tabular-nums"
            style={{
              fontSize: 'clamp(4rem, 15vw, 9rem)',
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}
          >
            0
          </span>
          <span
            className="font-black text-brand-red pb-2 sm:pb-4 md:pb-6"
            style={{
              fontSize: 'clamp(1.5rem, 5vw, 3.5rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            personas
          </span>
        </div>

        {/* Divider line */}
        <div className="counter-animate flex items-center justify-center gap-4 mb-8">
          <div className="h-px flex-1 max-w-32 bg-brand-gray-700" />
          <div className="w-2 h-2 rounded-full bg-brand-red" />
          <div className="h-px flex-1 max-w-32 bg-brand-gray-700" />
        </div>

        {/* Goal */}
        <p
          className="counter-animate text-brand-gray-400 text-sm sm:text-base leading-relaxed max-w-lg mx-auto"
        >
          {COUNTER_DATA.goal}
        </p>

        {/* Progress bar */}
        <div className="counter-animate mt-10 max-w-sm mx-auto">
          <div className="flex justify-between text-xs text-brand-gray-500 mb-2 font-medium">
            <span>0</span>
            <span className="text-brand-red font-bold">Meta 2027</span>
            <span>2,500</span>
          </div>
          <div className="h-2 bg-brand-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-coral to-brand-red rounded-full"
              style={{ width: `${Math.min((COUNTER_DATA.current / 2500) * 100, 100)}%` }}
            />
          </div>
          <p className="text-center text-xs text-brand-gray-600 mt-2 font-medium">
            {((COUNTER_DATA.current / 2500) * 100).toFixed(0)}% de la meta alcanzada
          </p>
        </div>

        {/* CTA */}
        <div className="counter-animate mt-10">
          <a href="#participa" className="btn-red btn-magnetic inline-flex">
            <span>Súmate ahora</span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-gray-900" />
    </section>
  )
}
