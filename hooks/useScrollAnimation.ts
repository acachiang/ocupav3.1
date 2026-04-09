'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  selector: string
  y?: number
  opacity?: number
  stagger?: number
  duration?: number
  ease?: string
  start?: string
}

export function useScrollAnimation({
  selector,
  y = 40,
  opacity = 0,
  stagger = 0.12,
  duration = 0.7,
  ease = 'power3.out',
  start = 'top 82%',
}: ScrollAnimationOptions) {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(selector, {
        y,
        opacity,
        stagger,
        duration,
        ease,
        scrollTrigger: {
          trigger: containerRef.current,
          start,
          once: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [selector, y, opacity, stagger, duration, ease, start])

  return containerRef
}

export function useCountUp(
  target: number,
  duration = 2000,
  threshold = 0.3
): { ref: React.RefObject<HTMLElement>; displayValue: React.MutableRefObject<number> } {
  const ref = useRef<HTMLElement>(null)
  const displayValue = useRef<number>(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          observer.disconnect()

          const start = performance.now()
          const step = (timestamp: number) => {
            const progress = Math.min((timestamp - start) / duration, 1)
            const ease = 1 - Math.pow(1 - progress, 3)
            const current = Math.floor(ease * target)
            displayValue.current = current
            if (el) el.textContent = current.toLocaleString('es-MX')
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        })
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration, threshold])

  return { ref, displayValue }
}
