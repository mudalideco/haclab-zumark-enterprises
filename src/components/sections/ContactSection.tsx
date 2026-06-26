'use client'

import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { Button } from '@/components/ui/Button'
import { AnimatedSection } from '@/components/ui/AnimatedSection'

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(6, 'Phone is required'),
  message: z.string().min(10, 'Please enter a message (at least 10 characters)'),
})

type FormData = z.infer<typeof formSchema>

const contactInfo = [
  { icon: Phone, label: 'Phone', value: '+256 784 539 599', href: 'tel:+256784539599' },
  { icon: Phone, label: 'Alt Phone', value: '+256 772 539 599', href: 'tel:+256772539599' },
  {
    icon: Mail,
    label: 'Email',
    value: 'zumarkenterprisesltd0210@gmail.com',
    href: 'mailto:zumarkenterprisesltd0210@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Makindye, Kampala, Uganda',
    href: 'https://maps.google.com/?q=Makindye+Kampala+Uganda',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Sat: 8:00 AM – 6:00 PM | Sunday: By appointment',
    href: null,
  },
]

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (formData: FormData) => {
    // Since this is a static site, we construct a mailto link with the form data
    const subject = encodeURIComponent(
      `Pest Control Inquiry from ${formData.name}`
    )
    const body = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    )
    const mailto = `mailto:zumarkenterprisesltd0210@gmail.com?subject=${subject}&body=${body}`
    const a = document.createElement('a')
    a.href = mailto
    a.click()
    reset()
  }

  return (
    <section id="contact" className="section-padding bg-surface">
      <div className="container-section">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Get In Touch
          </span>
          <SplitReveal
            as="h2"
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
          >
            Ready for a Pest-Free Home?
          </SplitReveal>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Contact us today for a free consultation. We&apos;ll assess your pest problem and 
            recommend the best solution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <AnimatedSection>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">
                  Your Name *
                </label>
                <input
                  id="name"
                  {...register('name')}
                  placeholder="e.g., David S."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  {...register('phone')}
                  type="tel"
                  placeholder="e.g., +256 784 539 599"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1.5">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  {...register('message')}
                  rows={4}
                  placeholder="Describe your pest problem..."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                <Send className="h-4 w-4 mr-2" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </AnimatedSection>

          {/* Contact Details */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-5">
              {contactInfo.map((item) => {
                const Icon = item.icon
                const content = (
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-border">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-medium">{item.value}</p>
                    </div>
                  </div>
                )

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      item.href.startsWith('http') ? 'noopener noreferrer' : undefined
                    }
                    className="block hover:shadow-md transition-shadow rounded-xl"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                )
              })}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
