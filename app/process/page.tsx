import type { Metadata } from 'next'
import { ListOrdered, CheckCircle2, Building2, MapPin, Repeat, Gavel, HardDrive } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import ProcessTimeline from '@/components/ui/ProcessTimeline'
import CTABanner from '@/components/ui/CTABanner'
import { processSteps } from '@/data/process'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Our Process | Structured E-Waste Disposal Workflow',
  description:
    'Understand Sunrup Pvt Ltd structured 7-step e-waste disposal process — from asset list sharing to Green Recycling Certificate issuance.',
}

const whyProcessHelps = [
  'Structured and predictable engagement workflow',
  'Clear documentation at every stage',
  "Minimal coordination burden on the client's team",
  'Compliance alignment throughout the process',
  'Transparent commercial and logistics management',
  'Timely certification after processing',
]

const engagementTypes = [
  {
    title: 'Single-location bulk disposal',
    icon: Building2,
  },
  {
    title: 'Multi-location PAN India collection',
    icon: MapPin,
  },
  {
    title: 'Recurring disposal programs',
    icon: Repeat,
  },
  {
    title: 'Auction-based procurement and disposal',
    icon: Gavel,
  },
  {
    title: 'Secure data destruction engagements',
    icon: HardDrive,
  },
]

export default function ProcessPage() {
  return (
    <>
      <header className="relative bg-forest-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-forest-400 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[380px] h-[380px] rounded-full bg-forest-500 blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-800/60 border border-forest-600/40 text-forest-200 text-sm font-medium mb-6">
              <ListOrdered className="w-4 h-4" aria-hidden />
              Seven-step workflow
            </div>
            <h1 className="heading-xl text-white text-balance">
              Our structured e-waste disposal process
            </h1>
            <p className="mt-6 body-lg text-forest-200 leading-relaxed max-w-2xl">
              From asset list sharing to recycling and certification — a clear
              path built for transparency, regulatory alignment, and operational
              convenience.
            </p>
          </div>
        </div>
      </header>

      <section className="section-padding bg-white" aria-labelledby="process-intro-heading">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h2 id="process-intro-heading" className="sr-only">
              Process introduction
            </h2>
            <p className="body-lg text-charcoal-600 leading-relaxed">
              Our process is designed to provide a clear, structured, and
              efficient path from initial requirement to compliant disposal and
              certification. Each step is built around transparency, regulatory
              alignment, and operational convenience for our clients.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-gray-50"
        aria-label="Step-by-step e-waste disposal workflow"
      >
        <div className="container-wide">
          <SectionHeader
            title="Step-by-step workflow"
            subtitle="The standard Sunrup engagement flow from list sharing through pickup, payment, recycling, and certification."
          />
          <ProcessTimeline steps={processSteps} />
        </div>
      </section>

      <section
        className="section-padding bg-white"
        aria-labelledby="why-process-heading"
      >
        <div className="container-wide">
          <SectionHeader
            title="Why this process helps clients"
            subtitle="Practical outcomes for teams that need predictability, documentation, and compliance without heavy internal overhead."
          />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto list-none p-0 m-0">
            {whyProcessHelps.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 p-4 rounded-xl bg-forest-50 border border-forest-100"
              >
                <CheckCircle2
                  className="w-5 h-5 text-forest-600 flex-shrink-0 mt-0.5"
                  strokeWidth={2}
                  aria-hidden
                />
                <span className="text-[15px] text-charcoal-700 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section-padding bg-gray-50"
        aria-labelledby="engagement-types-heading"
      >
        <div className="container-wide">
          <SectionHeader
            title="Common engagement types"
            subtitle="Flexible models for single sites, nationwide programs, recurring disposal, auctions, and secure destruction."
          />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0 max-w-5xl mx-auto">
            {engagementTypes.map((type) => (
              <li key={type.title}>
                <article
                  className={cn(
                    'flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm',
                    'hover:border-forest-100 hover:shadow-md transition-shadow'
                  )}
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center">
                    <type.icon className="w-5 h-5" strokeWidth={1.6} aria-hidden />
                  </div>
                  <h3 className="font-semibold text-charcoal-950 text-[15px] leading-snug pt-1.5">
                    {type.title}
                  </h3>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section-padding bg-forest-900"
        aria-labelledby="certificate-note-heading"
      >
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2
              id="certificate-note-heading"
              className="heading-lg text-white text-balance"
            >
              Green Recycling Certificate timeline
            </h2>
            <div className="mt-6 h-1 w-16 rounded-full bg-forest-400 mx-auto" />
            <p className="mt-8 body-lg text-forest-200 leading-relaxed">
              Green Recycling Certificates are issued within approximately{' '}
              <strong className="text-white font-semibold">25–40 days</strong>{' '}
              after processing is completed. The timeline may vary based on
              material volume and processing requirements.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to start your disposal workflow?"
        description="Share your asset list or scope — we will walk you through assessment, commercial terms, logistics, and certification."
      />
    </>
  )
}
