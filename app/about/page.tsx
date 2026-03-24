import type { Metadata } from 'next'
import {
  ShieldCheck,
  Eye,
  Leaf,
  BadgeCheck,
  Lock,
  Handshake,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import SectionHeader from '@/components/ui/SectionHeader'
import FeatureCard from '@/components/ui/FeatureCard'
import CTABanner from '@/components/ui/CTABanner'

export const metadata: Metadata = {
  title: 'About Sunrup | Compliant E-Waste Disposal Partner',
  description:
    'Learn about Sunrup Pvt Ltd — a trusted partner for compliant e-waste management, IT asset lifecycle services, and sustainable disposal solutions across India.',
}

const values = [
  {
    title: 'Compliance First',
    description:
      'Regulatory alignment is foundational to every engagement.',
    icon: ShieldCheck,
  },
  {
    title: 'Transparency',
    description:
      'Clear processes, documentation, and communication at every stage.',
    icon: Eye,
  },
  {
    title: 'Environmental Responsibility',
    description:
      'Commitment to sustainable disposal and resource recovery.',
    icon: Leaf,
  },
  {
    title: 'Operational Reliability',
    description:
      'Consistent, dependable service delivery across India.',
    icon: BadgeCheck,
  },
  {
    title: 'Data Security',
    description:
      'Controlled handling of sensitive IT assets throughout the disposal process.',
    icon: Lock,
  },
  {
    title: 'Client Partnership',
    description:
      'Long-term relationships built on trust and mutual value.',
    icon: Handshake,
  },
]

export default function AboutPage() {
  return (
    <>
      <section
        className="relative bg-forest-900 overflow-hidden"
        aria-labelledby="about-hero-heading"
      >
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-forest-400 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-forest-300 blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-20 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-wider text-forest-300 mb-4">
              About Sunrup
            </p>
            <h1
              id="about-hero-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight text-balance"
            >
              Compliant E-Waste Disposal Partner Across India
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-forest-200 leading-relaxed max-w-2xl">
              Environmentally responsible e-waste management and IT asset
              lifecycle services for PSUs, government, banks, MNCs, and
              educational institutions.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button
                href="/contact"
                size="lg"
                className="bg-white text-forest-900 hover:bg-gray-100"
              >
                Contact Our Team
              </Button>
              <Button
                href="/services"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                View Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="about-body-heading">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h2 id="about-body-heading" className="heading-xl text-charcoal-950">
              Who We Are
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-forest-600" />
            <div className="mt-8 space-y-6 body-base text-charcoal-600 leading-relaxed">
              <p>
                Sunrup Pvt Ltd is a trusted partner in environmentally
                responsible e-waste management and IT asset lifecycle services.
                With a strong presence across India, we support Public Sector
                Undertakings, Government Departments, Banks, MNCs, and
                Educational Institutions in managing e-waste in a compliant,
                secure, and sustainable manner.
              </p>
              <p>
                Our objective is to assist organizations in responsibly disposing
                obsolete IT assets and electronic equipment while ensuring full
                regulatory compliance and environmental responsibility.
              </p>
              <p>
                Sunrup operates through authorized and compliant recycling
                partners, adhering to the E-Waste (Management) Rules, 2016 and
                industry best practices for safe and responsible recycling. Our
                processes are designed to provide end-to-end e-waste management
                solutions, ensuring transparency, regulatory compliance, and
                environmentally sound disposal practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-gray-50"
        aria-labelledby="mission-heading"
      >
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2 id="mission-heading" className="heading-lg text-charcoal-950">
              Our Mission
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-forest-600 mx-auto" />
            <p className="mt-8 body-lg text-charcoal-600 leading-relaxed">
              To provide organizations across India with reliable, compliant, and
              environmentally responsible e-waste management and IT asset
              lifecycle solutions that simplify disposal, protect data, and
              support sustainability.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="values-heading">
        <div className="container-wide">
          <SectionHeader
            title="Our Values"
            subtitle="Principles that guide how we work with every client and partner."
          />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 list-none p-0 m-0">
            {values.map((item) => (
              <li key={item.title}>
                <FeatureCard
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section-padding bg-forest-900 text-white"
        aria-labelledby="nationwide-heading"
      >
        <div className="container-wide">
          <div className="max-w-3xl">
            <h2 id="nationwide-heading" className="heading-lg text-white">
              Nationwide Operations
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-forest-400" />
            <p className="mt-8 body-base text-forest-200 leading-relaxed">
              With operational capabilities spanning the length and breadth of
              India, Sunrup supports organizations across metros, tier-2 cities,
              and industrial zones. Our logistics network enables efficient
              pickup, transportation, and processing of e-waste from any
              location, ensuring nationwide coverage for both single-site and
              multi-location disposal requirements.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-white"
        aria-labelledby="sustainability-heading"
      >
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h2
                id="sustainability-heading"
                className="heading-lg text-charcoal-950"
              >
                Sustainability Commitment
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-forest-600" />
            </div>
            <p className="body-base text-charcoal-600 leading-relaxed lg:pt-2">
              At Sunrup, sustainability is not just a compliance requirement —
              it is a core principle. We work with authorized recycling partners
              to ensure that e-waste is processed using environmentally sound
              methods. Our goal is to minimize landfill impact, support
              responsible resource recovery, and help organizations achieve their
              sustainability objectives through practical, compliant disposal
              solutions.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Partner with Sunrup for Responsible E-Waste Management"
        description="Discuss your disposal requirements with our team and explore compliant, secure options tailored to your organization."
        primaryLabel="Request a Proposal"
        primaryHref="/contact"
        secondaryLabel="Schedule an Assessment"
        secondaryHref="/contact"
      />
    </>
  )
}
