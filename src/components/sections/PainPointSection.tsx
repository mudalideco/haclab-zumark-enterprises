'use client'

import { Bug, Home, AlertTriangle } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const risks = [
  {
    icon: Bug,
    title: 'Health Risks',
    description:
      'Mosquitoes spread malaria. Cockroaches trigger asthma. Rodents carry diseases. Pests threaten your family&apos;s health every day.',
  },
  {
    icon: Home,
    title: 'Property Damage',
    description:
      'Termites silently destroy wooden structures. Rodents chew through wiring. A small infestation today is a costly repair tomorrow.',
  },
  {
    icon: AlertTriangle,
    title: 'Business Reputation',
    description:
      'Pest sightings can damage your business reputation. Hotels, restaurants, and offices need a pest-free environment to thrive.',
  },
]

export function PainPointSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">
            Don&apos;t Wait
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Pests Don&apos;t Wait. Neither Should You.
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            What starts as a small pest problem can quickly become a major infestation. 
            Protect what matters most with professional pest control.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {risks.map((risk, i) => {
            const Icon = risk.icon
            return (
              <AnimatedSection key={risk.title} delay={i * 0.15}>
                <div className="bg-white rounded-xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow h-full">
                  <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center mb-5">
                    <Icon className="h-7 w-7 text-red-500" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">{risk.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{risk.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
