import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export default function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden py-20 lg:py-24" aria-labelledby="cta-heading">
      <img
        src="/images/cta.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#7C360A] via-[#B8500D] to-[#D6671A] opacity-90"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-charcoal/25" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,179,107,0.3),transparent_45%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full border-[28px] border-white/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-10 -z-10 h-80 w-80 rounded-full border-[36px] border-white/10"
        aria-hidden="true"
      />

      <Reveal className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white backdrop-blur-sm">
            Start Your Project
          </span>

          <h2
            id="cta-heading"
            className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Ready to Build Your Dream Project?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white sm:text-lg">
            Let&apos;s bring your construction vision to life. Get in touch with BEKHO CIVIL WORKS
            today.
          </p>

          <div className="mt-9 flex justify-center">
            <a href="#contact" className="btn-light">
              CONTACT US TODAY
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
