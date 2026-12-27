import { ArrowUp, ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import { COMPANY, NAV_LINKS, SERVICES, whatsappLink } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-charcoal text-white">
      <div className="h-1 w-full bg-orange-gradient" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-500/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-x relative pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 font-display text-lg font-semibold text-white">
              Building your vision. Creating your future.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
              Quality building and construction solutions from Chinyonga, Blantyre, Malawi —
              delivered with professional workmanship and attention to detail.
            </p>
            <a href="#contact" className="btn-primary mt-7">
              GET A QUOTE
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer quick links">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition hover:text-brand-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
              Our Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-sm text-white/60 transition hover:text-brand-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
              Get In Touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span className="text-white/70">
                  Chinyonga, Blantyre,
                  <br />
                  Malawi
                </span>
              </li>

              {COMPANY.phones.map((phone) => (
                <li key={phone.display} className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                  <a
                    href={`tel:${phone.tel}`}
                    className="font-semibold text-white/80 transition hover:text-brand-300"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}

              {COMPANY.phones.map((phone) => (
                <li key={`whatsapp-${phone.display}`} className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                    aria-hidden="true"
                  />
                  <a
                    href={whatsappLink(phone.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/70 transition hover:text-brand-300"
                  >
                    WhatsApp {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {year} BEKHO CIVIL WORKS. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>Chinyonga • Blantyre • Malawi</p>
            <a
              href="#home"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-brand-400 hover:bg-brand-500"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
