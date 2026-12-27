import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const POINTS = [
  'Quality building solutions',
  'Professional workmanship',
  'Attention to detail',
  'Client-focused delivery',
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-brand-50 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div
            className="absolute -left-4 -top-4 h-28 w-28 rounded-2xl bg-orange-gradient opacity-90 shadow-glow sm:-left-6 sm:-top-6 sm:h-36 sm:w-36"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-5 -right-4 h-full w-full rounded-3xl border-2 border-brand-500/30 sm:-bottom-6 sm:-right-6"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-3xl shadow-2xl shadow-charcoal/20">
            <img
              src="/images/about.jpg"
              alt="Construction professionals reviewing plans together on a building site"
              className="h-[420px] w-full object-cover sm:h-[500px] lg:h-[560px]"
              loading="lazy"
              decoding="async"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-5 bottom-5 flex items-center gap-4 rounded-2xl border border-white/15 bg-charcoal/80 p-4 backdrop-blur-md sm:inset-x-7 sm:bottom-7">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-gradient text-white shadow-glow">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  Proudly based in Chinyonga
                </p>
                <p className="mt-0.5 text-xs text-white/65">Blantyre, Malawi</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Who We Are"
              title={
                <>
                  About <span className="text-gradient-ember">BEKHO Civil Works</span>
                </>
              }
              description="BEKHO CIVIL WORKS is a construction company based in Chinyonga, Blantyre, Malawi, dedicated to delivering quality building and construction solutions. We are committed to transforming ideas into strong, functional and beautiful structures through professional workmanship, attention to detail and dedication to quality."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm font-semibold text-charcoal">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-brand-500"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-9 flex flex-wrap items-center gap-5">
            <a href="#services" className="btn-primary">
              LEARN MORE
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:text-brand-500"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
