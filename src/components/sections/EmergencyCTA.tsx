'use client'

import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SplitReveal } from '@/components/primitives/SplitReveal'

export function EmergencyCTA() {
  return (
    <section className="py-16 bg-accent">
      <div className="container-section text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-sm font-semibold text-amber-100 uppercase tracking-wider">
            24/7 Emergency Service
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6 text-white"
          >
            Have a Pest Emergency?
          </SplitReveal>
          <p className="text-amber-100 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Snakes in your compound? Severe infestation out of control? We respond fast — 
            call us now and we&apos;ll be there.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="xl"
              className="bg-white text-accent hover:bg-amber-50 text-lg font-semibold"
            >
              <a href="tel:+256784539599">
                <Phone className="h-5 w-5 mr-2" />
                +256 784 539 599
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="xl"
              className="border-white/30 text-white hover:bg-white/10 text-lg"
            >
              <a href="#contact">Request Callback</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
