'use client'
import { useState } from 'react'
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react'
import { THERMOMETER_OPTIONS } from '@/lib/constants'

type Step = 'vote' | 'capture' | 'result'

export default function Thermometer() {
  const [selected, setSelected] = useState<string | null>(null)
  const [step, setStep] = useState<Step>('vote')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [submitted, setSubmitted] = useState(false)

  const totalVotes = THERMOMETER_OPTIONS.reduce((a, b) => a + b.votes, 0)

  const handleVote = (id: string) => {
    if (step !== 'vote') return
    setSelected(id)
    setTimeout(() => setStep('capture'), 400)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep('result')
    setSubmitted(true)
  }

  return (
    <section
      id="termometro"
      className="py-20 md:py-28 bg-brand-gray-50"
    >
      <div className="max-w-3xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-0.5 w-8 bg-brand-red" />
            <span className="text-xs font-bold tracking-widest uppercase text-brand-red">
              Termómetro ciudadano
            </span>
            <div className="h-0.5 w-8 bg-brand-red" />
          </div>
          <h2
            className="font-black text-brand-black mb-4"
            style={{
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
            }}
          >
            ¿Cuál es el principal problema
            <br />
            hoy en Mexicali?
          </h2>
          <p className="text-brand-gray-500 text-base">
            Tu opinión suma a la conversación ciudadana real.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-card border border-brand-gray-200 overflow-hidden shadow-sm">

          {/* Step: Vote */}
          {step === 'vote' && (
            <div className="p-6 md:p-8">
              <p className="text-xs font-bold tracking-widest uppercase text-brand-gray-400 mb-5">
                Selecciona una opción:
              </p>
              <div className="flex flex-col gap-3">
                {THERMOMETER_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleVote(option.id)}
                    className={`
                      group relative w-full text-left px-5 py-4 rounded-xl border-2
                      font-semibold text-base transition-all duration-200 cursor-pointer
                      ${selected === option.id
                        ? 'border-brand-red bg-red-50 text-brand-red'
                        : 'border-brand-gray-200 text-brand-black hover:border-brand-red/50 hover:bg-red-50/30'
                      }
                    `}
                  >
                    <span className="flex items-center justify-between">
                      <span>{option.label}</span>
                      <span
                        className={`
                          w-5 h-5 rounded-full border-2 flex-shrink-0 transition-all duration-200
                          ${selected === option.id
                            ? 'border-brand-red bg-brand-red'
                            : 'border-brand-gray-300 group-hover:border-brand-red'
                          }
                        `}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step: Capture */}
          {step === 'capture' && !submitted && (
            <div className="p-6 md:p-8">
              {/* Selected badge */}
              <div className="flex items-center gap-2 mb-6 p-3 bg-red-50 rounded-xl border border-brand-red/20">
                <CheckCircle2 size={18} className="text-brand-red flex-shrink-0" />
                <p className="text-sm font-semibold text-brand-red">
                  Votaste por:{' '}
                  <strong>
                    {THERMOMETER_OPTIONS.find((o) => o.id === selected)?.label}
                  </strong>
                </p>
              </div>

              {/* Locked results preview */}
              <div className="mb-6 p-4 bg-brand-gray-50 rounded-xl border border-brand-gray-200">
                <div className="flex items-center gap-2 mb-3">
                  <Lock size={14} className="text-brand-gray-400" />
                  <p className="text-xs font-bold text-brand-gray-500 tracking-wide uppercase">
                    Resultados completos bloqueados
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  {THERMOMETER_OPTIONS.map((option) => (
                    <div key={option.id} className="flex items-center gap-3">
                      <span className="text-xs text-brand-gray-400 w-24 truncate">
                        {option.label}
                      </span>
                      <div className="flex-1 h-2 bg-brand-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-gray-300 rounded-full"
                          style={{ width: '??%' }}
                        />
                      </div>
                      <span className="text-xs text-brand-gray-300 font-mono w-6">??%</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm text-brand-gray-600 leading-relaxed mb-6">
                Déjanos tus datos para{' '}
                <strong className="text-brand-black">ver los resultados completos</strong>{' '}
                y sumarte a la conversación ciudadana real.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Tu nombre"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="
                    w-full px-4 py-3 rounded-xl border-2 border-brand-gray-200
                    text-brand-black placeholder:text-brand-gray-400
                    focus:outline-none focus:border-brand-red
                    transition-colors duration-200 text-sm font-medium
                  "
                />
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="
                    w-full px-4 py-3 rounded-xl border-2 border-brand-gray-200
                    text-brand-black placeholder:text-brand-gray-400
                    focus:outline-none focus:border-brand-red
                    transition-colors duration-200 text-sm font-medium
                  "
                />
                <input
                  type="tel"
                  placeholder="Tu celular (opcional)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="
                    w-full px-4 py-3 rounded-xl border-2 border-brand-gray-200
                    text-brand-black placeholder:text-brand-gray-400
                    focus:outline-none focus:border-brand-red
                    transition-colors duration-200 text-sm font-medium
                  "
                />
                <button type="submit" className="btn-red btn-magnetic w-full justify-center mt-2">
                  <span>Ver resultados y unirme</span>
                  <ArrowRight size={15} className="relative z-10" />
                </button>
                <p className="text-xs text-brand-gray-400 text-center">
                  Al continuar, aceptas nuestro{' '}
                  <a href="#privacidad" className="underline hover:text-brand-red transition-colors">
                    aviso de privacidad
                  </a>
                  .
                </p>
              </form>
            </div>
          )}

          {/* Step: Result */}
          {step === 'result' && (
            <div className="p-6 md:p-8">
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle2 size={20} className="text-green-500" />
                <p className="font-bold text-brand-black">
                  ¡Gracias, {formData.name || 'ciudadano'}! Aquí están los resultados:
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {[...THERMOMETER_OPTIONS]
                  .map((opt) => ({
                    ...opt,
                    votes: opt.id === selected ? opt.votes + 1 : opt.votes,
                  }))
                  .sort((a, b) => b.votes - a.votes)
                  .map((option) => {
                    const pct = Math.round(((option.votes + (option.id === selected ? 1 : 0)) / (totalVotes + 1)) * 100)
                    const isSelected = option.id === selected
                    return (
                      <div key={option.id}>
                        <div className="flex justify-between mb-1.5">
                          <span
                            className={`text-sm font-semibold ${isSelected ? 'text-brand-red' : 'text-brand-black'}`}
                          >
                            {option.label}
                            {isSelected && (
                              <span className="ml-2 text-xs font-bold text-brand-red">← Tu voto</span>
                            )}
                          </span>
                          <span className="text-sm font-bold tabular-nums text-brand-black">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-3 bg-brand-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${isSelected ? 'bg-brand-red' : 'bg-brand-gray-300'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
              </div>

              <div className="mt-8 pt-6 border-t border-brand-gray-100 flex flex-col sm:flex-row gap-3">
                <a href="#participa" className="btn-red btn-magnetic flex-1 justify-center">
                  <span>Unirme a OCUPA</span>
                </a>
                <a href="#ruta-2027" className="btn-outline btn-magnetic flex-1 justify-center">
                  <span>Ver el plan 2027</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
