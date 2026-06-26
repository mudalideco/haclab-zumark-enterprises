'use client'

import { ShieldCheck, FileCheck, AlertTriangle } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const safetyPoints = [
  {
    icon: FileCheck,
    title: 'MAAIF Registered Products',
    description:
      'All pest control products we use are registered with the Ministry of Agriculture, Animal Industry and Fisheries (MAAIF). This guarantees they meet safety and efficacy standards.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified Technicians',
    description:
      'Our technicians are trained in safe chemical handling, proper application techniques, and emergency response protocols to protect your family and pets.',
  },
  {
    icon: AlertTriangle,
    title: 'Safety-First Approach',
    description:
      'We conduct pre-treatment assessments, provide clear safety instructions, and use targeted application methods to minimise exposure to non-target areas.',
  },
]

export function SafetySection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">
            Safety First
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Safety &amp; Compliance
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Your safety is our top priority. We comply with all Ugandan regulations and 
            use only authorised, registered products.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {safetyPoints.map((point, i) => {
            const Icon = point.icon
            return (
              <AnimatedSection key={point.title} delay={i * 0.15}>
                <div className="bg-white rounded-xl p-8 shadow-sm border border-border h-full">
                  <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center mb-5">
                    <Icon className="h-7 w-7 text-amber-600" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">{point.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{point.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>

        <div className="mt-12 p-6 rounded-xl bg-amber-50 border border-amber-200 max-w-2xl mx-auto text-center">
          <p className="text-amber-800 font-medium">
            &ldquo;We use only government-registered products and certified machinery, always.&rdquo;
          </p>
          <p className="text-amber-600 text-sm mt-1">— David, Owner, Zumark Enterprises</p>
        </div>
      </div>
    </section>
  )
}
