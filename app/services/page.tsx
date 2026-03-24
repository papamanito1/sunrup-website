import type { Metadata } from 'next'
import { services } from '@/data/services'
import Button from '@/components/ui/Button'
import SectionHeader from '@/components/ui/SectionHeader'
import ServiceCard from '@/components/ui/ServiceCard'
import CTABanner from '@/components/ui/CTABanner'
import { cn } from '@/lib/cn'
import { FileText, ClipboardList, UserCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services | E-Waste Recycling, Data Destruction & Logistics',
  description:
    'Explore Sunrup Pvt Ltd services including e-waste recycling, battery waste management, IT asset refurbishment, data destruction, reverse logistics, and compliance support.',
}

const SERVICE_CHUNK = 3

const betweenGroupCtas = [
  {
    text: 'Need help with e-waste disposal?',
    buttonLabel: 'Request a Proposal',
  },
  {
    text: 'Looking for secure data destruction?',
    buttonLabel: 'Schedule an Assessment',
  },
  {
    text: 'Ready to streamline your IT asset disposal?',
    buttonLabel: 'Contact Our Team',
  },
] as const

function chunkServices<T>(items: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size))
  }
  return out
}

function MiniCtaStrip({
  text,
  buttonLabel,
  className,
}: {
  text: string
  buttonLabel: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-forest-100 bg-forest-50 px-6 py-8 sm:px-10 sm:py-10',
        className
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <p className="text-lg sm:text-xl font-semibold text-charcoal-950 text-balance">
          {text}
        </p>
        <Button href="/contact" variant="primary" size="md" className="shrink-0">
          {buttonLabel}
        </Button>
      </div>
    </div>
  )
}

export default function ServicesPage() {
  const groups = chunkServices(services, SERVICE_CHUNK)

  return (
    <>
      <section
        className="relative bg-forest-900 overflow-hidden"
        aria-labelledby="services-hero-heading"
      >
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-forest-400 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-forest-300 blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wider text-forest-300 mb-4">
              What We Offer
            </p>
            <h1
              id="services-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight text-balance"
            >
              E-Waste, IT Assets & Compliance — End to End
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-forest-200 leading-relaxed max-w-2xl">
              From recycling and reverse logistics to secure data destruction and
              statutory documentation — structured services for institutional and
              enterprise programs across India.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                href="/contact"
                size="lg"
                className="bg-white text-forest-900 hover:bg-gray-100"
              >
                Request a Proposal
              </Button>
              <Button
                href="/about"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                About Sunrup
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50" aria-labelledby="services-grid-heading">
        <div className="container-wide">
          <SectionHeader
            title="Our Services"
            subtitle="Ten integrated capabilities to support compliant disposal, logistics, and regulatory alignment."
          />
          <h2 id="services-grid-heading" className="sr-only">
            Full service listing
          </h2>
          <div className="space-y-12">
            {groups.map((group, groupIndex) => (
              <div key={groupIndex}>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0">
                  {group.map((service) => (
                    <li key={service.slug}>
                      <ServiceCard
                        title={service.title}
                        description={service.description}
                        icon={service.icon}
                      />
                    </li>
                  ))}
                </ul>
                {groupIndex < betweenGroupCtas.length && (
                  <MiniCtaStrip
                    className="mt-12"
                    text={betweenGroupCtas[groupIndex].text}
                    buttonLabel={betweenGroupCtas[groupIndex].buttonLabel}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-white border-t border-gray-100"
        aria-labelledby="epr-detail-heading"
      >
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="flex gap-4">
              <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-forest-50 text-forest-700">
                <FileText className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <div>
                <h2
                  id="epr-detail-heading"
                  className="heading-lg text-charcoal-950"
                >
                  EPR / PRO Support — In Depth
                </h2>
                <div className="mt-3 h-1 w-16 rounded-full bg-forest-600" />
                <p className="mt-6 body-base text-charcoal-600 leading-relaxed">
                  Extended Producer Responsibility and Producer Responsibility
                  Organisation obligations require careful planning and
                  documentation. Sunrup supports producers and brand owners with
                  structured approaches to meeting regulatory expectations,
                  coordinating with authorized channels, and aligning disposal
                  activity with compliance timelines.
                </p>
                <p className="mt-4 body-base text-charcoal-600 leading-relaxed">
                  Whether you need ongoing program support or project-specific
                  assistance, we help simplify coordination between your internal
                  teams and compliant recycling networks.
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-gray-50 border border-gray-100 p-8 lg:p-10">
              <h3 className="font-semibold text-charcoal-950 mb-4">
                Typical focus areas
              </h3>
              <ul className="space-y-3 body-base text-charcoal-600 list-disc pl-5">
                <li>Alignment with E-Waste (Management) Rules, 2016</li>
                <li>Coordination with authorized processing partners</li>
                <li>Support for reporting and record-keeping expectations</li>
                <li>Practical execution across PAN India logistics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-gray-50"
        aria-labelledby="documentation-detail-heading"
      >
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="order-2 lg:order-1 rounded-2xl bg-white border border-gray-100 p-8 lg:p-10 shadow-sm">
              <h3 className="font-semibold text-charcoal-950 mb-4">
                Forms & records we commonly support
              </h3>
              <ul className="space-y-2 text-[15px] text-charcoal-600">
                <li className="flex gap-2">
                  <span className="text-forest-600 font-medium">•</span>
                  Form 2, Form 3, Form 6, Form 10 and related statutory records
                </li>
                <li className="flex gap-2">
                  <span className="text-forest-600 font-medium">•</span>
                  Traceability documentation across pickup to processing
                </li>
                <li className="flex gap-2">
                  <span className="text-forest-600 font-medium">•</span>
                  Certificates and disposal evidence for internal audit
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2 flex gap-4">
              <div className="flex-shrink-0 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-forest-50 text-forest-700">
                <ClipboardList className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <div>
                <h2
                  id="documentation-detail-heading"
                  className="heading-lg text-charcoal-950"
                >
                  Documentation Support — In Depth
                </h2>
                <div className="mt-3 h-1 w-16 rounded-full bg-forest-600" />
                <p className="mt-6 body-base text-charcoal-600 leading-relaxed">
                  Institutional e-waste programs depend on clear, consistent
                  paperwork. Our documentation support is designed to reduce
                  friction for procurement, environment, and IT teams by
                  structuring records around your internal approval and audit
                  requirements.
                </p>
                <p className="mt-4 body-base text-charcoal-600 leading-relaxed">
                  We work with you to ensure forms and supporting evidence reflect
                  the actual movement and processing of material — supporting
                  both compliance and operational transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-white"
        aria-labelledby="vendor-detail-heading"
      >
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center lg:text-left lg:max-w-none lg:mx-0">
            <div className="lg:flex lg:gap-10 lg:items-start">
              <div className="flex justify-center lg:justify-start mb-6 lg:mb-0">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-forest-50 text-forest-700">
                  <UserCheck className="w-7 h-7" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <h2
                  id="vendor-detail-heading"
                  className="heading-lg text-charcoal-950"
                >
                  Vendor Empanelment Support — In Depth
                </h2>
                <div className="mt-3 h-1 w-16 rounded-full bg-forest-600 mx-auto lg:mx-0" />
                <p className="mt-6 body-base text-charcoal-600 leading-relaxed">
                  Many organizations run formal empanelment for e-waste vendors.
                  Sunrup supports teams preparing technical and commercial
                  submissions, demonstrating compliant processing routes, and
                  articulating how pickup, logistics, and certification will be
                  delivered at scale.
                </p>
                <p className="mt-4 body-base text-charcoal-600 leading-relaxed">
                  We aim to make your evaluation process straightforward — with
                  clear scope, timelines, and documentation that procurement and
                  technical committees can rely on.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Start a Conversation About Your E-Waste Program"
        description="Share your asset list or disposal objectives — we will help you plan compliant pickup, processing, and documentation."
        primaryLabel="Submit Asset List"
        primaryHref="/contact"
        secondaryLabel="Contact Our Team"
        secondaryHref="/contact"
      />
    </>
  )
}
