export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
            light ? 'text-brand-300' : 'text-brand-700'
          }`}
        >
          <span className="h-[2px] w-8 rounded-full bg-orange-gradient" aria-hidden="true" />
          {eyebrow}
          {centered && (
            <span className="h-[2px] w-8 rounded-full bg-orange-gradient" aria-hidden="true" />
          )}
        </div>
      )}

      <h2
        className={`mt-4 font-display text-3xl font-extrabold uppercase leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.8rem] ${
          light ? 'text-white' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-[17px] ${
            centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          } ${light ? 'text-white/65' : 'text-charcoal/65'}`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
