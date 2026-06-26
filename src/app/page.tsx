'use client'

import dynamic from 'next/dynamic'

const Header = dynamic(() => import('@/components/sections/Header').then((m) => ({ default: m.Header })), { ssr: false })
const HeroSection = dynamic(() => import('@/components/sections/HeroSection').then((m) => ({ default: m.HeroSection })), { ssr: false })
const TrustBar = dynamic(() => import('@/components/sections/TrustBar').then((m) => ({ default: m.TrustBar })), { ssr: false })
const PainPointSection = dynamic(() => import('@/components/sections/PainPointSection').then((m) => ({ default: m.PainPointSection })), { ssr: false })
const ServicesGrid = dynamic(() => import('@/components/sections/ServicesGrid').then((m) => ({ default: m.ServicesGrid })), { ssr: false })
const ProcessTimeline = dynamic(() => import('@/components/sections/ProcessTimeline').then((m) => ({ default: m.ProcessTimeline })), { ssr: false })
const WhyUsSection = dynamic(() => import('@/components/sections/WhyUsSection').then((m) => ({ default: m.WhyUsSection })), { ssr: false })
const TestimonialsSection = dynamic(() => import('@/components/sections/TestimonialsSection').then((m) => ({ default: m.TestimonialsSection })), { ssr: false })
const ServiceAreas = dynamic(() => import('@/components/sections/ServiceAreas').then((m) => ({ default: m.ServiceAreas })), { ssr: false })
const PricingSection = dynamic(() => import('@/components/sections/PricingSection').then((m) => ({ default: m.PricingSection })), { ssr: false })
const SafetySection = dynamic(() => import('@/components/sections/SafetySection').then((m) => ({ default: m.SafetySection })), { ssr: false })
const FAQSection = dynamic(() => import('@/components/sections/FAQSection').then((m) => ({ default: m.FAQSection })), { ssr: false })
const BlogTips = dynamic(() => import('@/components/sections/BlogTips').then((m) => ({ default: m.BlogTips })), { ssr: false })
const EmergencyCTA = dynamic(() => import('@/components/sections/EmergencyCTA').then((m) => ({ default: m.EmergencyCTA })), { ssr: false })
const ContactSection = dynamic(() => import('@/components/sections/ContactSection').then((m) => ({ default: m.ContactSection })), { ssr: false })
const Footer = dynamic(() => import('@/components/sections/Footer').then((m) => ({ default: m.Footer })), { ssr: false })

export default function HomePage() {
  return (
    <main>
      <Header />
      <HeroSection />
      <TrustBar />
      <PainPointSection />
      <ServicesGrid />
      <ProcessTimeline />
      <WhyUsSection />
      <TestimonialsSection />
      <ServiceAreas />
      <PricingSection />
      <SafetySection />
      <FAQSection />
      <BlogTips />
      <EmergencyCTA />
      <ContactSection />
      <Footer />
    </main>
  )
}
