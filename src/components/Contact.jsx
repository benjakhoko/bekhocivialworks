import { useState } from 'react'
import {
  CheckCircle2,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { COMPANY, SERVICE_OPTIONS, whatsappLink } from '../data/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const INITIAL_VALUES = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
}

const FIELD_ORDER = ['name', 'phone', 'email', 'service', 'message']

function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your full name.'

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.'
  } else if (!/^[+\d][\d\s()-]{6,}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.service) errors.service = 'Please select the service you need.'
  if (!values.message.trim()) errors.message = 'Please tell us a little about your project.'

  return errors
}

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {message}
    </p>
  )
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstError = FIELD_ORDER.find((field) => nextErrors[field])
    if (firstError) {
      setSubmitted(false)
      document.getElementById(`contact-${firstError}`)?.focus()
      return
    }

    setSubmitted(true)
  }

  const resetForm = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setSubmitted(false)
  }

  const enquiryText = [
    'Hello BEKHO CIVIL WORKS,',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Service: ${values.service}`,
    `Message: ${values.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n')

  const enquiryLink = whatsappLink(COMPANY.phones[0].whatsapp, enquiryText)

  const inputClass = (field) => `field ${errors[field] ? 'field-error' : ''}`

  return (
    <section id="contact" className="relative overflow-hidden bg-mist py-24 lg:py-32">
      <div
        className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-brand-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Get In Touch"
            title={
              <>
                Let&apos;s Talk About <span className="text-gradient-ember">Your Project</span>
              </>
            }
            description="Have a question or a project in mind? Reach out to BEKHO CIVIL WORKS using the details below or send us a message."
          />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <Reveal delay={0.05} className="h-full">
            <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-card ring-1 ring-charcoal/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-gradient text-white shadow-glow">
                <Phone className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-charcoal">Call Us</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                Speak directly with our team about your building project.
              </p>
              <div className="mt-5 space-y-2.5">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={`tel:${phone.tel}`}
                    className="group flex items-center justify-between rounded-xl border border-charcoal/10 bg-mist/60 px-4 py-3 transition hover:border-brand-500/40 hover:bg-brand-50"
                    aria-label={`Call BEKHO CIVIL WORKS on ${phone.display}`}
                  >
                    <span className="font-display text-base font-bold text-charcoal transition group-hover:text-brand-700">
                      {phone.display}
                    </span>
                    <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-card ring-1 ring-charcoal/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-gradient text-white shadow-glow">
                <MessageCircle className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-charcoal">WhatsApp</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                Chat with us on WhatsApp for quick enquiries and quotes.
              </p>
              <div className="mt-5 space-y-2.5">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={whatsappLink(phone.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl bg-orange-cta px-4 py-3 text-white shadow-glow transition hover:brightness-110"
                    aria-label={`Chat with BEKHO CIVIL WORKS on WhatsApp at ${phone.display}`}
                  >
                    <span className="font-display text-base font-bold">{phone.display}</span>
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.15} className="h-full">
            <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-card ring-1 ring-charcoal/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-charcoal/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-gradient text-white shadow-glow">
                <MapPin className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-charcoal">Visit Us</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                We are based in Chinyonga, Blantyre — reach out and let&apos;s discuss your project.
              </p>
              <div className="mt-5 rounded-xl border border-charcoal/10 bg-mist/60 px-4 py-3">
                <p className="font-display text-base font-bold text-charcoal">
                  Chinyonga, Blantyre
                </p>
                <p className="mt-0.5 text-sm text-charcoal/60">Malawi</p>
              </div>
              <a
                href={COMPANY.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:text-brand-500"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-charcoal/5 sm:p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-charcoal">Send Us a Message</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                Tell us about your project and the service you need.
              </p>

              <div
                className="mt-5 flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-[13px] leading-relaxed text-brand-800"
                role="note"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <p>
                  <strong className="font-bold">Frontend-only form:</strong> this form is not yet
                  connected to a backend or form service, so submissions are not received
                  automatically. Please call or WhatsApp us directly, or use the WhatsApp button
                  after submitting.
                </p>
              </div>

              {submitted ? (
                <div
                  className="mt-6 rounded-2xl border border-brand-200 bg-mist/70 p-6"
                  role="status"
                  aria-live="polite"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-gradient text-white shadow-glow">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h4 className="mt-4 font-display text-xl font-bold text-charcoal">
                    Thank you, {values.name.trim().split(' ')[0]}!
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    Your details have been checked, but because this demo form is not connected to a
                    backend, your message has not been sent yet. Tap the button below to send it to
                    us on WhatsApp, or call us directly.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={enquiryLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      SEND VIA WHATSAPP
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center justify-center rounded-xl border border-charcoal/15 px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-charcoal transition hover:border-brand-500 hover:text-brand-700"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal/70"
                    >
                      Full Name <span className="text-brand-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={handleChange}
                      placeholder="e.g. John Banda"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={inputClass('name')}
                    />
                    <FieldError id="error-name" message={errors.name} />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal/70"
                    >
                      Phone Number <span className="text-brand-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={values.phone}
                      onChange={handleChange}
                      placeholder="e.g. 0888 541 267"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={inputClass('phone')}
                    />
                    <FieldError id="error-phone" message={errors.phone} />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal/70"
                    >
                      Email Address{' '}
                      <span className="font-medium normal-case tracking-normal text-charcoal/45">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={inputClass('email')}
                    />
                    <FieldError id="error-email" message={errors.email} />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal/70"
                    >
                      Service Required <span className="text-brand-600" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`${inputClass('service')} ${values.service ? '' : 'text-charcoal/45'}`}
                    >
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <FieldError id="error-service" message={errors.service} />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal/70"
                    >
                      Message <span className="text-brand-600" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, location, timeline or any questions you have."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`${inputClass('message')} resize-y`}
                    />
                    <FieldError id="error-message" message={errors.message} />
                  </div>

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-charcoal/50">
                      Fields marked with <span className="text-brand-600">*</span> are required.
                    </p>
                    <button type="submit" className="btn-primary">
                      SEND MESSAGE
                      <Send className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-charcoal/5">
              <iframe
                title="Google Maps location of Chinyonga, Blantyre, Malawi"
                src={COMPANY.mapsEmbed}
                className="h-[300px] w-full border-0 sm:h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex items-center gap-3 border-t border-charcoal/5 px-5 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-gradient text-white shadow-glow">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-charcoal">
                    Chinyonga, Blantyre
                  </p>
                  <p className="text-xs text-charcoal/60">Malawi</p>
                </div>
              </div>
            </div>

            <div className="relative mt-5 overflow-hidden rounded-3xl bg-charcoal p-7 text-white shadow-card">
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-500/30 blur-2xl"
                aria-hidden="true"
              />
              <h3 className="relative font-display text-xl font-bold">Need a quick answer?</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/65">
                Message us on WhatsApp and we&apos;ll get back to you as soon as possible.
              </p>
              <a
                href={whatsappLink(COMPANY.phones[0].whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary relative mt-5 w-full"
              >
                WHATSAPP US
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="relative mt-4 text-xs text-white/55">
                Or call{' '}
                <a
                  href={`tel:${COMPANY.phones[0].tel}`}
                  className="font-semibold text-brand-300 hover:underline"
                >
                  {COMPANY.phones[0].display}
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
