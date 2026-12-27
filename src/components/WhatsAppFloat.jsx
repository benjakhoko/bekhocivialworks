import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { COMPANY, whatsappLink } from '../data/site'

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={whatsappLink(COMPANY.phones[0].whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BEKHO CIVIL WORKS on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, ease: 'easeOut' }}
      className="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-orange-cta text-white shadow-glow transition duration-300 hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <span
        className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-brand-500/70"
        aria-hidden="true"
      />
      <MessageCircle className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-charcoal px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition duration-300 group-hover:opacity-100 lg:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  )
}
