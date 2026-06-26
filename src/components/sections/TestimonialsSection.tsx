'use client'

import { useEffect, useState, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Button } from '@/components/ui/Button'

const testimonials = [
  {
    name: 'Sarah N.',
    location: 'Makindye',
    text: 'Zumark saved us from a severe bedbug infestation. They were professional, prompt, and the treatment was highly effective. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Peter K.',
    location: 'Bukoto',
    text: 'We had termites destroying our wooden structures. Zumark identified the problem quickly and treated it. Six months later, no sign of termites.',
    rating: 5,
  },
  {
    name: 'Grace M.',
    location: 'Muyenga',
    text: 'Our restaurant needed regular pest control. Zumark provides consistent, reliable service. Our kitchen has never been cleaner or safer.',
    rating: 5,
  },
  {
    name: 'Joseph W.',
    location: 'Ntinda',
    text: 'Fast response for a snake in our compound! The team came within an hour, safely removed it, and advised us on prevention. Very grateful.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const next = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrent((prev) => (prev + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  const prev = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  useEffect(() => {
    const interval = setInterval(() => {
      next()
    }, 5000)
    return () => clearInterval(interval)
  }, [next])

  const t = testimonials[current]

  return (
    <section className="section-padding bg-primary">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-emerald-300 uppercase tracking-wider">
            Testimonials
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6 text-white"
          >
            What Our Clients Say
          </SplitReveal>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/10">
            <div className="flex gap-1 mb-6 justify-center">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <blockquote className="text-xl md:text-2xl text-white/90 text-center leading-relaxed mb-6 font-heading font-medium">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            <div className="text-center">
              <p className="text-white font-semibold">{t.name}</p>
              <p className="text-emerald-300 text-sm">{t.location}</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="ghost"
              size="sm"
              onClick={prev}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? 'bg-white w-6' : 'bg-white/30'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={next}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
