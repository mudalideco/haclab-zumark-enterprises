'use client'

import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import { Shield, Users, Clock, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

const stats = [
  { label: 'Years Experience', value: 5, suffix: '+', icon: Shield, color: 'text-emerald-500' },
  { label: 'Happy Clients', value: 500, suffix: '+', icon: Users, color: 'text-emerald-500' },
  { label: 'Response Time', value: 2, suffix: 'hrs', icon: Clock, color: 'text-amber-500' },
  { label: 'Satisfaction', value: 98, suffix: '%', icon: Star, color: 'text-amber-500' },
]

function Counter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView || !ref.current) return

    const duration = 2000
    const startTime = performance.now()
    const start = 0

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(start + (end - start) * eased)

      if (ref.current) {
        ref.current.textContent = current.toString()
      }

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, end])

  return (
    <span ref={ref}>
      0<span>{suffix}</span>
    </span>
  )
}

export function TrustBar() {
  return (
    <section className="py-12 bg-primary">
      <div className="container-section">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="text-center">
                <Icon className={cn('h-8 w-8 mx-auto mb-3', stat.color)} />
                <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-heading">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-emerald-200 text-sm">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
