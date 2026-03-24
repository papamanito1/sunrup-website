import type { Metadata } from 'next'
import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'
import ContactForm from '@/components/ui/ContactForm'
import SectionHeader from '@/components/ui/SectionHeader'
import { siteConfig } from '@/data/siteConfig'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Contact Sunrup | Request an E-Waste Disposal Proposal',
  description:
    'Connect with Sunrup Pvt Ltd for compliant e-waste disposal, IT asset lifecycle management, secure data destruction, and reverse logistics support across India.',
}

function ContactDetailRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex gap-4">
      <span
        className="flex-shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-700 border border-forest-100"
        aria-hidden
      >
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-400">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="mt-1 block text-base font-medium text-charcoal-950 hover:text-forest-700 transition-colors break-words"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-base font-medium text-charcoal-950 break-words">
            {value}
          </p>
        )}
      </div>
    </div>
  )
  return content
}

export default function ContactPage() {
  const { email, phone, address, addressLine2 } = siteConfig.contact

  return (
    <>
      <header className="relative bg-forest-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-forest-400 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-forest-300 blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 sm:py-24 lg:py-28">
          <h1 className="heading-xl text-white text-balance max-w-3xl">
            Contact Us
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-forest-200 max-w-2xl leading-relaxed">
            Looking for a reliable partner for e-waste disposal, IT asset
            lifecycle management, secure data destruction, or reverse logistics
            support? Connect with Sunrup Pvt Ltd for compliant and sustainable
            disposal solutions across India.
          </p>
        </div>
      </header>

      <main>
        <section
          className="section-padding bg-white"
          aria-labelledby="contact-main-heading"
        >
          <div className="container-wide">
            <h2 id="contact-main-heading" className="sr-only">
              Contact information and inquiry form
            </h2>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <p className="text-sm font-semibold text-forest-700 uppercase tracking-wide">
                    Get in touch
                  </p>
                  <p className="mt-2 heading-lg text-charcoal-950">
                    We respond within 1–2 business days
                  </p>
                  <div className="mt-4 h-1 w-16 rounded-full bg-forest-600" />
                </div>

                <div className="space-y-6 rounded-2xl border border-gray-100 bg-gray-50/80 p-6 sm:p-8">
                  <ContactDetailRow
                    icon={Mail}
                    label="Email"
                    value={email}
                    href={`mailto:${email}`}
                  />
                  <ContactDetailRow
                    icon={Phone}
                    label="Phone"
                    value={phone}
                    href={`tel:${phone.replace(/\s/g, '')}`}
                  />
                  <ContactDetailRow
                    icon={MapPin}
                    label="Address"
                    value={address}
                  />
                  <ContactDetailRow
                    icon={MapPin}
                    label="Coverage"
                    value={addressLine2}
                  />
                </div>

                <div>
                  <Link
                    href="#"
                    className={cn(
                      'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold',
                      'bg-forest-600 text-white hover:bg-forest-700',
                      'border border-forest-700/20 shadow-sm transition-colors',
                      'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600'
                    )}
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden />
                    Chat on WhatsApp
                  </Link>
                  <p className="mt-2 text-xs text-charcoal-400">
                    WhatsApp link placeholder—replace with your business number
                    when ready.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm">
                  <h3 className="text-lg font-semibold text-charcoal-950 mb-1">
                    Send a message
                  </h3>
                  <p className="text-sm text-charcoal-500 mb-6">
                    Share your requirement and we will follow up with next
                    steps.
                  </p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section-padding bg-gray-50 border-t border-gray-100"
          aria-labelledby="map-heading"
        >
          <div className="container-wide">
            <h2 id="map-heading" className="sr-only">
              Office location map
            </h2>
            <div
              className="flex h-[300px] flex-col items-center justify-center gap-3 rounded-2xl bg-gray-100 border border-gray-200 text-charcoal-500"
              role="img"
              aria-label="Map embed placeholder"
            >
              <MapPin className="h-10 w-10 text-forest-600/70" strokeWidth={1.5} />
              <p className="text-sm font-medium text-charcoal-600">
                Map Embed — Placeholder
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-white border-t border-gray-100">
          <div className="container-wide max-w-3xl">
            <SectionHeader
              title="Share Your E-Waste Disposal Requirement"
              subtitle="Whether you have a one-time disposal need or require an ongoing e-waste management partner, we are here to help. Share your requirement details and our team will get back to you within 1–2 business days."
            />
          </div>
        </section>
      </main>
    </>
  )
}
