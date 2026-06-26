'use client'

import { Lightbulb, AlertTriangle, Home } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const tips = [
  {
    icon: Lightbulb,
    title: 'Seal Entry Points',
    description:
      'Check for cracks in walls, gaps around pipes, and holes in window screens. Sealing these entry points is your first line of defence against pests.',
  },
  {
    icon: Home,
    title: 'Keep a Clean Kitchen',
    description:
      'Cockroaches and ants are attracted to food debris. Wipe counters daily, store food in sealed containers, and take out the rubbish regularly.',
  },
  {
    icon: AlertTriangle,
    title: 'Watch for Standing Water',
    description:
      'Mosquitoes breed in stagnant water. Empty buckets, unclog gutters, and change pet water bowls daily to reduce mosquito breeding grounds around your home.',
  },
]

export function BlogTips() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">
            Pest Prevention Tips
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Simple Tips to Keep Pests Away
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A little prevention goes a long way. Here are three simple steps you can take 
            today to reduce pest activity around your home.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tips.map((tip, i) => {
            const Icon = tip.icon
            return (
              <AnimatedSection key={tip.title} delay={i * 0.15}>
                <div className="bg-white rounded-xl p-8 shadow-sm border border-border h-full hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center mb-5">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-3">{tip.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{tip.description}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
