'use client'

import { Phone, Mail, MapPin, ChevronUp } from 'lucide-react'

const footerLinks = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '#' },
      { label: 'Services', href: '#services' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Termite Control', href: '#services' },
      { label: 'Mosquito Control', href: '#services' },
      { label: 'Rodent Control', href: '#services' },
      { label: 'Snake Removal', href: '#services' },
      { label: 'Fumigation', href: '#services' },
    ],
  },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-foreground text-white">
      {/* Top section */}
      <div className="container-section py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-xl font-bold mb-4">
              Zumark<span className="text-primary">.</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Professional pest control services for homes and businesses in Kampala, Uganda.
              Safe, effective, and reliable.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+256784539599"
                className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-primary" />
                +256 784 539 599
              </a>
              <a
                href="mailto:zumarkenterprisesltd0210@gmail.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-primary" />
                zumarkenterprisesltd0210@gmail.com
              </a>
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span>Makindye, Kampala, Uganda</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-primary mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-section py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Zumark Enterprises Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">
              Powered by{' '}
              <a
                href="https://haclab.net"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white hover:text-primary transition-colors"
              >
                Haclab Co Ltd
              </a>
            </p>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Scroll to top"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
