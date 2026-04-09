'use client'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ALLIES } from '@/lib/constants'

export default function Allies() {
  const sectionRef = useScrollAnimation({
    selector: '.ally-animate',
    y: 30,
    stagger: 0.08,
    duration: 0.6,
  }) as React.RefObject<HTMLElement>

  return (
    <section
      id="aliados"
      ref={sectionRef}
      className="py-16 md:py-24 bg-white border-t border-brand-gray-100"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="ally-animate flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-brand-red" />
            <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
              Organizaciones aliadas
            </span>
            <div className="h-0.5 w-8 bg-brand-red" />
          </div>
          <p className="ally-animate text-brand-gray-500 text-base leading-relaxed">
            Trabajamos junto a organizaciones, ciudadanos y liderazgos comprometidos con una
            comunidad más fuerte y participativa.
          </p>
        </div>

        {/* Logos grid — placeholders */}
        <div className="ally-animate grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-6">
          {ALLIES.map((ally) => (
            <div
              key={ally.id}
              className="
                aspect-[3/2] rounded-xl border-2 border-dashed border-brand-gray-200
                flex flex-col items-center justify-center gap-1
                hover:border-brand-red/40 hover:bg-red-50/30
                transition-all duration-200 cursor-pointer group
              "
              title={ally.name}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-brand-gray-300 group-hover:text-brand-red/50 transition-colors"
              >
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
                <line x1="12" y1="12" x2="12" y2="12" />
              </svg>
              <span className="text-[10px] text-brand-gray-300 font-medium tracking-wider group-hover:text-brand-red/40 transition-colors">
                LOGO
              </span>
            </div>
          ))}
        </div>

        <p className="ally-animate text-center text-xs text-brand-gray-400 mt-8 font-medium tracking-wide">
          ¿Tu organización quiere aliarse?{' '}
          <a href="mailto:contacto@ocupa.mx" className="text-brand-red hover:underline">
            Contáctanos
          </a>
        </p>
      </div>
    </section>
  )
}
