import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { HERO_HIGHLIGHTS } from '../data/site'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen min-h-[100svh] items-center overflow-hidden bg-charcoal pb-20 pt-32 lg:pb-24 lg:pt-36"
    >
      <img
        src="/images/hero.jpg"
        alt="Construction team on a large building site with concrete works in progress"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        fetchPriority="high"
        decoding="async"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/25 to-charcoal/70"
        aria-hidden="true"
      />
      <div
        className="absolute -right-32 top-1/3 -z-10 h-[30rem] w-[30rem] rounded-full bg-brand-500/25 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-400/10 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="container-x relative"
      >
        <div className="max-w-4xl">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-300 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            Chinyonga, Blantyre — Malawi
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-6 font-display text-[2.6rem] font-extrabold uppercase leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.1rem]"
          >
            Building Your Vision.
            <span className="mt-2 block text-gradient-orange">Creating Your Future.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            At BEKHO CIVIL WORKS, we turn construction ideas into reality through quality
            workmanship, reliable services and professional building solutions.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#services" className="btn-primary">
              EXPLORE OUR SERVICES
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-outline-light">
              CONTACT US
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.ul variants={itemVariants} className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
            {HERO_HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur-sm transition duration-300 hover:border-brand-400/40 hover:bg-white/[0.1]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-gradient text-white shadow-glow">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="text-[13px] font-semibold leading-snug text-white">{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </motion.div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50 transition hover:text-brand-300 md:flex"
        aria-label="Scroll down to the About section"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
