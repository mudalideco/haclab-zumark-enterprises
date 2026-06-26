'use client'

import { Check } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'
import { Button } from '@/components/ui/Button'

const plans = [
  {
    name: 'Residential',
    price: '100,000',
    unit: 'UGX',
    period: 'starting',
    features: [
      'Interior pest treatment',
      'Cockroach & ant control',
      'Mosquito fogging',
      'Follow-up visit included',
      'Safety guidance provided',
    ],
    popular: false,
  },
  {
    name: 'Commercial',
    price: '250,000',
    unit: 'UGX',
    period: 'starting',
    features: [
      'Full premises inspection',
      'Comprehensive fumigation',
      'Rodent control program',
      'Monthly maintenance',
      'Emergency callouts',
      'Service report provided',
    ],
    popular: true,
  },
  {
    name: 'Emergency',
    price: 'Call',
    unit: '',
    period: 'for quote',
    features: [
      'Same-day response',
      'Snake removal & relocation',
      'Severe infestation treatment',
      '24/7 availability',
      'Follow-up monitoring',
      'Prevention plan',
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="section-padding bg-background">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Pricing
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Transparent Pricing, No Surprises
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Choose the plan that fits your needs. Every service includes a professional 
            assessment and free aftercare advice.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 0.15}>
              <div
                className={`relative rounded-2xl p-8 border-2 h-full flex flex-col ${
                  plan.popular
                    ? 'border-primary bg-primary text-white shadow-xl scale-105 md:scale-105'
                    : 'border-border bg-white'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3
                    className={`font-heading text-xl font-bold ${
                      plan.popular ? 'text-white' : ''
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <div className="mt-4">
                    {plan.unit && (
                      <span
                        className={`text-sm ${
                          plan.popular ? 'text-emerald-200' : 'text-muted-foreground'
                        }`}
                      >
                        {plan.unit}{' '}
                      </span>
                    )}
                    <span className="font-heading text-4xl font-bold">{plan.price}</span>
                    {plan.period && (
                      <span
                        className={`text-sm block ${
                          plan.popular ? 'text-emerald-200' : 'text-muted-foreground'
                        }`}
                      >
                        {plan.period}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check
                        className={`h-5 w-5 flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'text-emerald-300' : 'text-emerald-500'
                        }`}
                      />
                      <span
                        className={
                          plan.popular ? 'text-emerald-50' : 'text-muted-foreground text-sm'
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={plan.popular ? 'default' : 'outline'}
                  size="lg"
                  className={plan.popular ? 'bg-white text-primary hover:bg-emerald-50' : ''}
                >
                  <a href="#contact">Get Started</a>
                </Button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
