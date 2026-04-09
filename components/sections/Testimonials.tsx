'use client'
import { Quote } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { TESTIMONIALS } from '@/lib/constants'

export default function Testimonials() {
  const sectionRef = useScrollAnimation({
    selector: '.testimonial-card',
    y: 40,
    stagger: 0.15,
    duration: 0.7,
  }) as React.RefObject<HTMLElement>

  return (
    <section
      id="testimonios"
      ref={sectionRef}
      className="py-20 md:py-28 bg-brand-gray-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="divider-red" />
              <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
                Voces ciudadanas
              </span>
            </div>
            <h2
              className="font-black text-brand-black"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Personas reales,
              <br />
              cambios reales.
            </h2>
          </div>
          <p className="text-brand-gray-500 max-w-xs text-sm leading-relaxed">
            Ciudadanos de distintas colonias que encontraron en OCUPA una ruta de acción concreta.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="
                testimonial-card bg-white rounded-card p-8 md:p-10
                border border-brand-gray-200
                hover:shadow-card-hover hover:-translate-y-0.5
                transition-all duration-300 ease-out
                flex flex-col
              "
            >
              {/* Quote icon */}
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-6 text-brand-red">
                <Quote size={20} strokeWidth={1.5} />
              </div>

              {/* Quote text */}
              <blockquote
                className="font-semibold text-brand-black leading-relaxed mb-8 flex-1"
                style={{ fontSize: 'clamp(1.1rem, 2vw, 1.3rem)', lineHeight: 1.55 }}
              >
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author row */}
              <div className="flex items-center gap-4 pt-6 border-t border-brand-gray-100">
                {/* Avatar placeholder */}
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 img-placeholder border-2 border-brand-gray-200">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-brand-gray-300"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                  </div>
                </div>

                <div>
                  <p className="font-bold text-brand-black text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-brand-red font-semibold tracking-wide uppercase mt-0.5">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add-more hint */}
        <p className="text-center text-xs text-brand-gray-400 mt-8 font-medium tracking-wide uppercase">
          Más testimonios próximamente
        </p>
      </div>
    </section>
  )
}
