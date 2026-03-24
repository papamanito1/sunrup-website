import type { Metadata } from 'next'
import { Building2 } from 'lucide-react'
import IndustryCard from '@/components/ui/IndustryCard'
import CTABanner from '@/components/ui/CTABanner'
import { industries } from '@/data/industries'

export const metadata: Metadata = {
  title:
    'Industries We Serve | E-Waste Solutions for Government, Banks & Enterprises',
  description:
    'Sunrup Pvt Ltd serves PSUs, Government Departments, Banks, MNCs, Educational Institutions, and large enterprises with compliant e-waste disposal and IT asset lifecycle solutions.',
}

export default function IndustriesPage() {
  return (
    <>
      <header className="relative bg-forest-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-forest-400 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-forest-300 blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 sm:py-24 lg:py-28">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-800/60 border border-forest-600/40 text-forest-200 text-sm font-medium mb-6">
            <Building2 className="w-4 h-4" aria-hidden />
            Sectors &amp; institutions
          </div>
          <h1 className="heading-xl text-white text-balance max-w-3xl">
            Industries We Serve
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-forest-200 max-w-2xl leading-relaxed">
            Tailored e-waste and IT asset lifecycle support for public and
            private sector organizations across India.
          </p>
        </div>
      </header>

      <main>
        <section
          className="section-padding bg-white"
          aria-labelledby="industries-intro-heading"
        >
          <div className="container-wide">
            <div className="max-w-3xl">
              <h2 id="industries-intro-heading" className="sr-only">
                Overview
              </h2>
              <p className="body-lg text-charcoal-600 leading-relaxed">
                We support a broad range of public and private sector
                organizations with scalable, secure, and compliant e-waste
                disposal and IT asset lifecycle solutions. Our services are
                tailored to meet the specific documentation, compliance, and
                operational requirements of each sector.
              </p>
            </div>
          </div>
        </section>

        <section
          className="section-padding bg-gray-50 border-t border-gray-100"
          aria-labelledby="industries-grid-heading"
        >
          <div className="container-wide">
            <div className="max-w-2xl mb-12">
              <h2
                id="industries-grid-heading"
                className="heading-lg text-charcoal-950"
              >
                Who we work with
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-forest-600" />
              <p className="mt-6 body-base text-charcoal-500">
                From PSUs and government bodies to banks, MNCs, and
                multi-location enterprises—consistent processes and dependable
                execution at scale.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
              {industries.map((industry) => (
                <IndustryCard
                  key={industry.title}
                  title={industry.title}
                  description={industry.description}
                  icon={industry.icon}
                />
              ))}
            </div>
          </div>
        </section>

        <CTABanner
          title="Need a sector-specific disposal or compliance plan?"
          description="Tell us about your organization and assets. We will align documentation, logistics, and processing to your sector’s requirements."
          primaryLabel="Request a Proposal"
          primaryHref="/contact"
          secondaryLabel="Contact Our Team"
          secondaryHref="/contact"
        />
      </main>
    </>
  )
}
