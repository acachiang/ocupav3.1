'use client'
import { GraduationCap, FileText, Megaphone, HandHeart } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { PILLARS } from '@/lib/constants'
import type { Pillar } from '@/types'

const ICON_MAP: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap size={28} strokeWidth={1.5} />,
  FileText:      <FileText size={28} strokeWidth={1.5} />,
  Megaphone:     <Megaphone size={28} strokeWidth={1.5} />,
  HandHeart:     <HandHeart size={28} strokeWidth={1.5} />,
}

const CATEGORY_STYLES: Record<Pillar['categoryType'], string> = {
  civic:    'tag-civic',
  political: 'tag-political',
  social:   'tag-social',
}

const CARD_ACCENTS = [
  'bg-brand-red',
  'bg-brand-coral',
  'bg-brand-red',
  'bg-brand-black',
]

export default function Pillars() {
  const sectionRef = useScrollAnimation({
    selector: '.pillar-card',
    y: 50,
    stagger: 0.12,
    duration: 0.7,
  }) as React.RefObject<HTMLElement>

  return (
    <section
      id="pilares"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-18">
          <div className="flex items-center gap-2 mb-4">
            <div className="divider-red" />
            <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
              Nuestros pilares
            </span>
          </div>
          <h2
            className="font-black text-brand-black mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Cómo organizamos{' '}
            <br className="hidden sm:block" />
            la participación.
          </h2>
          <p className="text-brand-gray-500 text-lg leading-relaxed">
            Cuatro frentes de acción, un solo objetivo: ciudadanía activa y efectiva.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="
                pillar-card group relative bg-white border border-brand-gray-200
                rounded-card overflow-hidden
                hover:shadow-card-hover hover:-translate-y-1
                transition-all duration-300 ease-out
                flex flex-col p-7
              "
            >
              {/* Top accent bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${CARD_ACCENTS[idx]} transition-all duration-300 group-hover:h-1.5`}
              />

              {/* Icon */}
              <div
                className={`
                  w-12 h-12 rounded-xl flex items-center justify-center mb-6
                  ${idx % 2 === 0 ? 'bg-red-50 text-brand-red' : 'bg-brand-gray-100 text-brand-black'}
                `}
              >
                {ICON_MAP[pillar.icon]}
              </div>

              {/* Category tag */}
              <span className={`tag-pill ${CATEGORY_STYLES[pillar.categoryType]} mb-3`}>
                {pillar.category}
              </span>

              {/* Title */}
              <h3
                className="font-black text-brand-black mb-3"
                style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)', letterSpacing: '-0.02em' }}
              >
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-brand-gray-500 text-sm leading-relaxed flex-1">
                {pillar.description}
              </p>

              {/* Bottom CTA hint */}
              <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-brand-red opacity-0 group-hover:opacity-100 transition-opacity duration-200 tracking-wide uppercase">
                <span>Conocer más</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
