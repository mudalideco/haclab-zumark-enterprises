'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { SplitReveal } from '@/components/primitives/SplitReveal'

const faqs = [
  {
    q: 'How do I know if I have a pest problem?',
    a: 'Common signs include droppings, damaged wood or food packaging, unusual smells, scratching sounds in walls, and visible insects or rodents. If you notice any of these, contact us for a free inspection.',
  },
  {
    q: 'Are your treatments safe for children and pets?',
    a: 'Yes. We use MAAIF-registered products and follow strict safety protocols. We provide clear instructions on when it is safe to re-enter treated areas. For families with specific concerns, we offer low-toxicity options where appropriate.',
  },
  {
    q: 'How long does a treatment take?',
    a: 'Most residential treatments take 30–60 minutes depending on the size of the property and the severity of the infestation. Commercial fumigation may take longer. We will give you a time estimate during the initial consultation.',
  },
  {
    q: 'How often should I schedule pest control?',
    a: 'For most homes, quarterly treatments are sufficient. Commercial establishments, especially restaurants and hotels, benefit from monthly visits. We can customise a schedule based on your specific needs and pest pressure.',
  },
  {
    q: 'Do you offer emergency services?',
    a: 'Yes. For urgent situations like snake sightings or severe infestations, we prioritise same-day response. Call us for immediate assistance and we will arrange a technician to visit as soon as possible.',
  },
  {
    q: 'What areas do you cover?',
    a: 'We are based in Makindye and serve the greater Kampala area including Bukoto, Muyenga, Ntinda, Kololo, Kansanga, Buziga, and Kampala CBD. If you are unsure whether we cover your area, give us a call.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            FAQ
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Frequently Asked Questions
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Got questions? We have answers. If you don&apos;t see your question here, 
            feel free to contact us directly.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-surface transition-colors"
                aria-expanded={openIndex === i}
              >
                <span className="font-heading font-semibold text-base pr-4">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-muted-foreground leading-relaxed border-t border-border pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
