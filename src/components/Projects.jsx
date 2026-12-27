import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Info } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const EASE = [0.22, 1, 0.36, 1]

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filtered = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter],
  )

  return (
    <section id="projects" className="relative overflow-hidden bg-charcoal py-24 text-white lg:py-32">
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-brand-500/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-brand-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between">
          <Reveal className="max-w-2xl xl:max-w-xl">
            <SectionHeading
              light
              eyebrow="Our Work"
              title={
                <>
                  Project <span className="text-gradient-orange">Gallery</span>
                </>
              }
              description="A visual look at the type of quality construction we deliver — from modern homes and commercial buildings to structural work and elegant finishes."
            />
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-wrap gap-2 xl:shrink-0"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = filter === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setFilter(category.id)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition duration-300 ${
                    isActive
                      ? 'border-transparent bg-orange-cta text-white shadow-glow'
                      : 'border-white/15 text-white/65 hover:border-brand-400/60 hover:text-white'
                  }`}
                >
                  {category.label}
                </button>
              )
            })}
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          className="mt-8 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-white/60"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
          <p>
            Sample gallery: these images are representative placeholders and will be replaced with
            real BEKHO CIVIL WORKS project photographs.
          </p>
        </Reveal>

        <motion.div
          key={filter}
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
              }}
              className="group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl bg-charcoal ring-1 ring-white/10"
            >
              <div className={`relative w-full overflow-hidden ${project.aspect}`}>
                <img
                  src={project.image}
                  alt={`${project.title} – sample project photograph`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-charcoal/5 transition duration-500 group-hover:via-charcoal/35"
                  aria-hidden="true"
                />

                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-charcoal/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {project.categoryLabel}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-white px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-charcoal">
                  Sample
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-lg font-bold leading-snug text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/60">Sample project image</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <Reveal
          delay={0.05}
          className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-center sm:flex-row sm:text-left"
        >
          <div>
            <h3 className="font-display text-xl font-bold text-white">Ready to start your project?</h3>
            <p className="mt-1.5 text-sm text-white/60">
              Share your ideas with us and let&apos;s build something great together.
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
