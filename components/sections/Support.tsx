'use client'
import { Clock, Lightbulb, Heart, ArrowRight } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { SUPPORT_TIERS } from '@/lib/constants'
import type { SupportTier } from '@/types'

const TIER_CONFIG: Record<
  SupportTier['id'],
  { icon: React.ReactNode; color: string; bg: string; border: string }
> = {
  tiempo: {
    icon: <Clock size={28} strokeWidth={1.5} />,
    color: 'text-brand-red',
    bg: 'bg-red-50',
    border: 'border-brand-red/20',
  },
  talento: {
    icon: <Lightbulb size={28} strokeWidth={1.5} />,
    color: 'text-brand-coral',
    bg: 'bg-orange-50',
    border: 'border-brand-coral/20',
  },
  tesoro: {
    icon: <Heart size={28} strokeWidth={1.5} />,
    color: 'text-brand-black',
    bg: 'bg-brand-gray-100',
    border: 'border-brand-gray-200',
  },
}

export default function Support() {
  const sectionRef = useScrollAnimation({
    selector: '.support-card',
    y: 45,
    stagger: 0.15,
    duration: 0.75,
  }) as React.RefObject<HTMLElement>

  return (
    <section
      id="participa"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-brand-red" />
            <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
              Quiero apoyar
            </span>
            <div className="h-0.5 w-8 bg-brand-red" />
          </div>
          <h2
            className="font-black text-brand-black mb-4"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.25rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            Cada persona aporta
            <br />
            desde donde puede.
          </h2>
          <p className="text-brand-gray-500 text-lg leading-relaxed">
            Hay un lugar para ti en OCUPA, sin importar de cuánto tiempo o recursos dispongas.
          </p>
        </div>

        {/* 3Ts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {SUPPORT_TIERS.map((tier) => {
            const config = TIER_CONFIG[tier.id]
            return (
              <div
                key={tier.id}
                className="
                  support-card group relative flex flex-col
                  bg-white rounded-card border-2 border-brand-gray-100
                  p-8 md:p-10
                  hover:border-brand-red/30 hover:shadow-card-hover hover:-translate-y-1
                  transition-all duration-300 ease-out
                "
              >
                {/* Tier number */}
                <span className="absolute top-8 right-8 text-7xl font-black text-brand-gray-50 select-none leading-none pointer-events-none">
                  {tier.id === 'tiempo' ? '01' : tier.id === 'talento' ? '02' : '03'}
                </span>

                {/* Icon */}
                <div
                  className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center mb-6
                    border ${config.bg} ${config.color} ${config.border}
                  `}
                >
                  {config.icon}
                </div>

                {/* Title */}
                <h3
                  className="font-black text-brand-black mb-3 relative z-10"
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', letterSpacing: '-0.025em' }}
                >
                  {tier.title}
                </h3>

                {/* Description */}
                <p className="text-brand-gray-500 text-base leading-relaxed flex-1 mb-8 relative z-10">
                  {tier.description}
                </p>

                {/* CTA */}
                <a
                  href={tier.href}
                  className={`
                    inline-flex items-center gap-2 font-bold text-sm tracking-wide
                    ${config.color} group-hover:gap-3 transition-all duration-200
                    relative z-10
                  `}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            )
          })}
        </div>

        {/* Bottom banner */}
        <div className="mt-10 md:mt-12 relative overflow-hidden rounded-card bg-brand-red p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.3) 20px, rgba(255,255,255,0.3) 21px)',
            }}
          />
          <div className="relative">
            <h3 className="font-black text-white text-xl md:text-2xl mb-1" style={{ letterSpacing: '-0.02em' }}>
              ¿Listo para hacer la diferencia?
            </h3>
            <p className="text-red-100 text-sm">
              Únete a la comunidad ciudadana más activa de Mexicali.
            </p>
          </div>
          <a
            href="#"
            className="
              relative flex-shrink-0 inline-flex items-center gap-2
              bg-white text-brand-red font-black text-sm tracking-wide
              px-6 py-3.5 rounded-pill
              hover:bg-brand-black hover:text-white
              transition-all duration-300 btn-magnetic
            "
          >
            <span>{`Quiero participar →`}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
