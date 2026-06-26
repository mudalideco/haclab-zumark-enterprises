'use client'

import { MapPin } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const areas = [
  { name: 'Makindye', desc: 'Our home base — we know every corner' },
  { name: 'Bukoto', desc: 'Full coverage including residential areas' },
  { name: 'Muyenga', desc: 'Homes, apartments, and businesses' },
  { name: 'Ntinda', desc: 'Quick response times guaranteed' },
  { name: 'Kololo', desc: 'Premium residential and commercial' },
  { name: 'Kansanga', desc: 'Complete pest control services' },
  { name: 'Buziga', desc: 'Regular and emergency services' },
  { name: 'Kampala CBD', desc: 'Commercial, offices, and institutions' },
]

export function ServiceAreas() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">
            Coverage
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Areas We Serve
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Based in Makindye, we provide pest control services across Kampala and surrounding 
            areas. Fast response times wherever you are.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {areas.map((area, i) => (
            <AnimatedSection key={area.name} delay={i * 0.08}>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-border hover:border-primary/20 transition-colors">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading font-semibold">{area.name}</h3>
                  <p className="text-muted-foreground text-sm">{area.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
