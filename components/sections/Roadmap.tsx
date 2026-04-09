'use client'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { TIMELINE_ITEMS } from '@/lib/constants'

export default function Roadmap() {
  const sectionRef = useScrollAnimation({
    selector: '.roadmap-item',
    y: 40,
    stagger: 0.18,
    duration: 0.75,
  }) as React.RefObject<HTMLElement>

  return (
    <section
      id="ruta-2027"
      ref={sectionRef}
      className="py-20 md:py-28 bg-brand-black text-white overflow-hidden relative"
    >
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red" />

      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="divider-red" />
              <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
                Ruta 2027
              </span>
            </div>
            <h2
              className="font-black text-white"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              No improvisamos.
              <br />
              <span className="text-brand-red">Hay plan.</span>
            </h2>
          </div>
          <p className="text-brand-gray-400 max-w-xs text-sm leading-relaxed">
            Una hoja de ruta clara, medible y con objetivos concretos para cada etapa.
          </p>
        </div>

        {/* Timeline — horizontal on md+, vertical on mobile */}
        <div className="relative">

          {/* Horizontal connector line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[calc(16.67%)] right-[calc(16.67%)] h-0.5 bg-brand-gray-800">
            <div
              className="h-full bg-gradient-to-r from-brand-coral to-brand-red"
              style={{ width: '100%' }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-8 relative">
            {TIMELINE_ITEMS.map((item, idx) => (
              <div
                key={item.year}
                className="roadmap-item relative flex md:flex-col items-start md:items-center gap-6 md:gap-0 pb-8 md:pb-0"
              >
                {/* Vertical connector (mobile only) */}
                {idx < TIMELINE_ITEMS.length - 1 && (
                  <div className="md:hidden absolute left-[26px] top-[56px] bottom-0 w-0.5 bg-brand-gray-800" />
                )}

                {/* Year bubble */}
                <div className="flex-shrink-0 md:mx-auto mb-0 md:mb-6 relative z-10">
                  <div
                    className={`
                      w-14 h-14 rounded-full flex items-center justify-center
                      font-black text-sm border-2 transition-all duration-300
                      ${idx === 0
                        ? 'bg-brand-red border-brand-red text-white'
                        : idx === 1
                        ? 'bg-brand-gray-800 border-brand-coral text-brand-coral'
                        : 'bg-brand-gray-900 border-brand-gray-700 text-brand-gray-400'
                      }
                    `}
                  >
                    {item.year}
                  </div>
                  {/* Active indicator */}
                  {idx === 0 && (
                    <div className="absolute -inset-1.5 rounded-full border-2 border-brand-red/30 animate-pulse" />
                  )}
                </div>

                {/* Content */}
                <div className="md:text-center flex-1 md:flex-none">
                  <h3
                    className="font-black text-white mb-2"
                    style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', letterSpacing: '-0.02em' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-brand-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {/* Status badge */}
                  <div className="mt-4 inline-flex items-center gap-1.5 md:justify-center">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        idx === 0
                          ? 'bg-green-400 animate-pulse'
                          : idx === 1
                          ? 'bg-brand-coral'
                          : 'bg-brand-gray-600'
                      }`}
                    />
                    <span
                      className={`text-xs font-medium ${
                        idx === 0
                          ? 'text-green-400'
                          : idx === 1
                          ? 'text-brand-coral'
                          : 'text-brand-gray-600'
                      }`}
                    >
                      {idx === 0 ? 'En curso' : idx === 1 ? 'Próximo' : 'Objetivo final'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-20 p-8 md:p-10 bg-brand-gray-900 rounded-card border border-brand-gray-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-black text-white text-xl md:text-2xl mb-1" style={{ letterSpacing: '-0.02em' }}>
              ¿Quieres ser parte del plan?
            </h3>
            <p className="text-brand-gray-400 text-sm">
              Formación de células activas comienza ahora en tu colonia.
            </p>
          </div>
          <a href="#participa" className="btn-red btn-magnetic flex-shrink-0">
            <span>Registrarme</span>
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="relative z-10">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-gray-900" />
    </section>
  )
}
