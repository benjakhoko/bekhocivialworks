import { WHY_CHOOSE_US } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div
        className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-brand-50 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="The BEKHO Difference"
            title={
              <>
                Why Build With <span className="text-gradient-ember">BEKHO Civil Works?</span>
              </>
            }
            description="We combine practical construction expertise with a commitment to quality, reliability and customer satisfaction on every project."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={index * 0.08} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-2xl bg-mist/80 p-7 ring-1 ring-charcoal/5 transition duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl hover:shadow-charcoal/10">
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-orange-gradient transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute right-5 top-4 font-display text-5xl font-extrabold leading-none text-charcoal/[0.06] transition-colors duration-300 group-hover:text-brand-500/15"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>

                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-gradient text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" strokeWidth={2.1} aria-hidden="true" />
                  </span>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{item.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
