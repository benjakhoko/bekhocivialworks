import { Building2 } from 'lucide-react'

export default function Logo() {
  return (
    <a
      href="#home"
      className="group inline-flex shrink-0 items-center gap-3"
      aria-label="BEKHO CIVIL WORKS – back to top"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-orange-gradient text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
        <span
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]"
          aria-hidden="true"
        />
        <Building2 className="relative h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-wide text-white sm:text-xl">
          BEKHO
        </span>
        <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.32em] text-brand-300 sm:text-[10px]">
          Civil Works
        </span>
      </span>
    </a>
  )
}
