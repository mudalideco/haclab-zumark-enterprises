'use client'

import { Shield, Leaf, Award, Zap, Heart, BadgeCheck } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const reasons = [
  {
    icon: BadgeCheck,
    title: 'Registered & Authorised',
    description:
      'We use only government-registered pest control products and certified machinery, ensuring safe and legal treatments.',
  },
  {
    icon: Award,
    title: 'Trained Technicians',
    description:
      'Our team undergoes regular training on the latest pest control techniques, safety protocols, and customer service.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Options',
    description:
      'Where possible, we use environmentally responsible methods and products that are safe for your family and pets.',
  },
  {
    icon: Heart,
    title: 'Local Expertise',
    description:
      'Based in Makindye, we understand Kampala&apos;s unique pest challenges — from seasonal mosquitoes to termite-prone areas.',
  },
  {
    icon: Zap,
    title: 'Quick Response',
    description:
      'We prioritize urgent situations with same-day service. When pests strike, we&apos;re ready to respond fast.',
  },
  {
    icon: Shield,
    title: 'Transparent Pricing',
    description:
      'No hidden fees. No surprises. We provide clear quotes upfront so you know exactly what to expect.',
  },
]

export function WhyUsSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Why Choose Us
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Why Zumark Enterprises?
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We&apos;re not just another pest control company. Here&apos;s what sets us apart.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <AnimatedSection key={reason.title} delay={i * 0.1}>
                <div className="flex gap-4 p-6 rounded-xl bg-white border border-border hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-2">{reason.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
