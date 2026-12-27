import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SERVICES } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-mist py-24 lg:py-32">
      <div
        className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What We Do"
            title={
              <>
                Our <span className="text-gradient-ember">Services</span>
              </>
            }
            description="From foundations and structures to finishing, irrigation and water installation, we deliver comprehensive construction solutions built on quality, care and attention to detail."
          />
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-charcoal/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-charcoal/10">
                  <div className="relative h-52 shrink-0">
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={service.image}
                        alt={`${service.title} – representative construction photograph`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        loading="lazy"
                        decoding="async"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute right-5 top-4 font-display text-sm font-bold tracking-widest text-white/60"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <span className="absolute bottom-0 left-6 z-10 flex h-12 w-12 translate-y-1/2 items-center justify-center rounded-xl bg-orange-gradient text-white shadow-glow ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 pt-10">
                    <h3 className="font-display text-lg font-bold leading-snug text-charcoal">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                      {service.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="border-t border-charcoal/10 pt-5">
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-all duration-300 hover:gap-2.5 hover:text-brand-500"
                          aria-label={`Learn more about ${service.title}`}
                        >
                          Learn More
                          <ArrowRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal
          delay={0.1}
          className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl bg-charcoal px-7 py-8 text-center sm:flex-row sm:text-left lg:px-10"
        >
          <div>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Have a project in mind?
            </h3>
            <p className="mt-1.5 text-sm text-white/65">
              Tell us what you want to build and let&apos;s make it happen.
            </p>
          </div>
          <a href="#contact" className="btn-primary shrink-0">
            GET A QUOTE
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
