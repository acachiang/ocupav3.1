'use client'
import { ArrowRight, FileText, BookOpen, BarChart2 } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { INFO_SECTION } from '@/lib/constants'

const RESOURCE_ITEMS = [
  {
    icon: <BookOpen size={20} strokeWidth={1.5} />,
    label: 'Guías cívicas',
    desc: 'Documentos y materiales de formación ciudadana.',
  },
  {
    icon: <FileText size={20} strokeWidth={1.5} />,
    label: 'Reportes y análisis',
    desc: 'Seguimiento a temas prioritarios de la agenda local.',
  },
  {
    icon: <BarChart2 size={20} strokeWidth={1.5} />,
    label: 'Estadísticas y datos',
    desc: 'Indicadores de participación y resultados ciudadanos.',
  },
]

export default function InfoSection() {
  const sectionRef = useScrollAnimation({
    selector: '.info-animate',
    y: 35,
    stagger: 0.1,
    duration: 0.7,
  }) as React.RefObject<HTMLElement>

  return (
    <section
      id="informacion"
      ref={sectionRef}
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Text */}
          <div>
            <div className="info-animate flex items-center gap-2 mb-4">
              <div className="divider-red" />
              <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
                Recursos e información
              </span>
            </div>

            <h2
              className="info-animate font-black text-brand-black mb-6"
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 3.25rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              {INFO_SECTION.title}
            </h2>

            <p className="info-animate text-brand-gray-500 text-lg leading-relaxed mb-10">
              {INFO_SECTION.subtitle}
            </p>

            {/* Resource list */}
            <div className="info-animate flex flex-col gap-4 mb-10">
              {RESOURCE_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-4 rounded-xl bg-brand-gray-50 border border-brand-gray-100 hover:border-brand-red/30 transition-colors duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-white border border-brand-gray-200 flex items-center justify-center text-brand-red flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-bold text-brand-black text-sm mb-0.5">{item.label}</p>
                    <p className="text-brand-gray-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#" className="info-animate btn-outline btn-magnetic inline-flex">
              <span>{INFO_SECTION.cta}</span>
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Right: Image placeholder */}
          <div className="info-animate relative">
            {/* Main placeholder */}
            <div
              className="w-full aspect-[4/3] rounded-card img-placeholder border border-brand-gray-200"
              style={{
                background: 'linear-gradient(145deg, #f4f4f5 0%, #e4e4e7 60%, #d4d4d8 100%)',
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-brand-gray-400 select-none">
                <svg
                  width="56"
                  height="56"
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
                  Material gráfico / Imagen
                </span>
              </div>
            </div>

            {/* Floating accent card */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg border border-brand-gray-100 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-red flex items-center justify-center text-white">
                <FileText size={18} />
              </div>
              <div>
                <p className="text-xs font-bold text-brand-black">Materiales disponibles</p>
                <p className="text-xs text-brand-gray-500">Actualización constante</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
