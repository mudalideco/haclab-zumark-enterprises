'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { Phone, Shield } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    if (headlineRef.current) {
      const chars = headlineRef.current.querySelectorAll('span')
      tl.from(chars, {
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.035,
      })
    }

    if (subRef.current) {
      tl.from(subRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.7,
      }, '-=0.3')
    }

    if (ctaRef.current) {
      tl.from(ctaRef.current.children, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.15,
      }, '-=0.3')
    }
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative shapes */}
      <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-700/20 blur-3xl" />
      <div className="absolute bottom-[-20%] left-[-5%] w-[400px] h-[400px] rounded-full bg-emerald-600/10 blur-3xl" />

      <div className="container-section relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
            <Shield className="h-4 w-4 text-emerald-300" />
            <span className="text-sm font-medium text-emerald-100">
              Trusted Pest Control in Kampala
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            <span className="inline-block">Your </span>
            <span className="inline-block text-emerald-300">Trusted </span>
            <span className="inline-block">Pest Control </span>
            <span className="inline-block">Partner </span>
            <span className="inline-block">in Kampala</span>
          </h1>

          {/* Subheadline */}
          <p
            ref={subRef}
            className="text-lg sm:text-xl text-emerald-100/80 max-w-2xl leading-relaxed mb-8"
          >
            Professional fumigation and pest control for homes and businesses. 
            Using registered and authorised products for a safe, clean environment. 
            Same-day service across Kampala.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2 shadow-lg shadow-emerald-900/30" asChild>
              <a href="#contact">
                <Shield className="h-5 w-5" />
                Get a Free Quote
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 hover:text-white gap-2"
              asChild
            >
              <a href="tel:+256784539599">
                <Phone className="h-5 w-5" />
                Call +256 784 539 599
              </a>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-6 mt-12 text-emerald-200/70 text-sm">
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-300" />
              MAAIF Registered
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-300" />
              Trained Technicians
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-300" />
              Same-Day Service
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
