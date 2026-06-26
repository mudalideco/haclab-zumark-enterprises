'use client'

import {
  Bug,
  BugOff,
  Rat,
  AlertTriangle,
  Worm,
  Wind,
  SprayCan,
  Syringe,
} from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const services = [
  {
    icon: Worm,
    title: 'Termite Control',
    description:
      'Protect your property from structural damage with targeted termite treatments that eliminate colonies at the source.',
  },
  {
    icon: BugOff,
    title: 'Mosquito Control',
    description:
      'Reduce malaria risk around your home. We treat breeding grounds and indoor resting areas for effective control.',
  },
  {
    icon: Bug,
    title: 'Cockroach Elimination',
    description:
      'Fast, effective cockroach treatment for homes and restaurants using gel baits, sprays, and fogging methods.',
  },
  {
    icon: Syringe,
    title: 'Bedbug Treatment',
    description:
      'Complete bedbug elimination with heat treatment and chemical options for all infestation levels.',
  },
  {
    icon: Rat,
    title: 'Rodent Control',
    description:
      'Safe, strategic rodent baiting and exclusion to protect your property from rats and mice.',
  },
  {
    icon: AlertTriangle,
    title: 'Snake Removal',
    description:
      'Professional snake capture and removal. We identify, remove, and prevent re-entry.',
  },
  {
    icon: SprayCan,
    title: 'General Fumigation',
    description:
      'Comprehensive fumigation for warehouses, offices, hotels, and institutions with full safety protocols.',
  },
  {
    icon: Wind,
    title: 'Disinfection',
    description:
      'Professional disinfection services for a hygienic environment — ideal for hospitals, schools, and food areas.',
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Our Services
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Comprehensive Pest Control Solutions
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From common household pests to commercial infestations, we handle it all with 
            professional-grade products and proven methods.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <AnimatedSection key={service.title} delay={i * 0.08}>
                <div className="group bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-lg hover:border-primary/20 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
