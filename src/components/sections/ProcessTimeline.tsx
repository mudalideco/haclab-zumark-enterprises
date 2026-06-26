'use client'

import { Search, HandHelping, ShieldCheck } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const steps = [
  {
    icon: Search,
    title: 'Inspect',
    description:
      'We conduct a thorough inspection of your property to identify the pest, locate the source, and assess the extent of the infestation.',
    color: 'bg-emerald-500',
  },
  {
    icon: HandHelping,
    title: 'Treat',
    description:
      'Using registered and authorised products, we apply targeted treatment. Our trained technicians follow strict safety protocols for effective results.',
    color: 'bg-amber-500',
  },
  {
    icon: ShieldCheck,
    title: 'Prevent',
    description:
      'We provide guidance on preventing future infestations, including sealing entry points, removing attractants, and scheduling regular maintenance.',
    color: 'bg-emerald-700',
  },
]

export function ProcessTimeline() {
  return (
    <section id="process" className="section-padding bg-surface">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">
            Our Process
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Inspect. Treat. Prevent.
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our three-step process ensures thorough, effective pest control that delivers 
            lasting results for your home or business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-emerald-200 -translate-y-1/2" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <AnimatedSection key={step.title} delay={i * 0.2}>
                <div className="text-center relative">
                  <div
                    className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <span className="text-emerald-400 font-heading font-bold text-sm tracking-wider">
                    STEP 0{i + 1}
                  </span>
                  <h3 className="font-heading text-xl font-semibold mt-2 mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
