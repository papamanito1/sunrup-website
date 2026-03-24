import {
  MapPin,
  ClipboardCheck,
  Lock,
  ArrowRight,
  FileText,
  Leaf,
  CheckCircle2,
  Shield,
  Recycle,
  Globe2,
  Gavel,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import SectionHeader from '@/components/ui/SectionHeader'
import ServiceCard from '@/components/ui/ServiceCard'
import IndustryCard from '@/components/ui/IndustryCard'
import ProcessTimeline from '@/components/ui/ProcessTimeline'
import FAQAccordion from '@/components/ui/FAQAccordion'
import CTABanner from '@/components/ui/CTABanner'
import TrustBadgeStrip from '@/components/ui/TrustBadgeStrip'
import TestimonialCard from '@/components/ui/TestimonialCard'
import FeatureCard from '@/components/ui/FeatureCard'
import { services } from '@/data/services'
import { industries } from '@/data/industries'
import { processSteps } from '@/data/process'
import { faqItems } from '@/data/faq'

const expertise = [
  'PAN India e-waste sourcing and procurement',
  'Compliance with E-Waste (Management) Rules, 2016',
  'Extended Producer Responsibility (EPR) and PRO support services',
  'Vendor empanelment for e-waste disposal programs',
  'Assistance with statutory documentation including Form 2, Form 3, Form 6, Form 10, and related records',
  'Issuance of E-Waste Green Certificates',
  'Reverse logistics and transportation management across India',
  'Large-scale recycling and processing support for e-waste and battery waste',
  'Participation in e-waste auctions across MSTC, Ariba, Matexnet, Mjunction, A-One Salasar, and others',
]

const whyChooseUs = [
  {
    title: 'PAN India Reach',
    description:
      'We support e-waste collection, logistics, and processing across India through a strong operational network.',
    icon: MapPin,
  },
  {
    title: 'Compliance-Focused Approach',
    description:
      'Our processes align with the E-Waste (Management) Rules, 2016 and related regulatory requirements.',
    icon: ClipboardCheck,
  },
  {
    title: 'Secure Asset Handling',
    description:
      'We ensure controlled handling of obsolete IT assets, including secure data wiping and hard disk destruction.',
    icon: Lock,
  },
  {
    title: 'End-to-End Support',
    description:
      'From asset list review and site inspection to pickup, payment, recycling, and certificate issuance, we manage the complete lifecycle.',
    icon: ArrowRight,
  },
  {
    title: 'Documentation Assistance',
    description:
      'We support organizations with statutory documentation and process-related compliance requirements.',
    icon: FileText,
  },
  {
    title: 'Sustainable Disposal',
    description:
      'Our disposal model supports environmentally sound recycling and responsible waste management practices.',
    icon: Leaf,
  },
]

const complianceAreas = [
  'E-Waste (Management) Rules, 2016 alignment',
  'Documentation support',
  'Green recycling certification',
  'Asset handling traceability',
  'Secure disposal practices',
  'Support for EPR and PRO-related requirements',
]

const benefits = [
  'Dispose obsolete assets responsibly',
  'Improve environmental compliance',
  'Support sustainability goals',
  'Reduce internal coordination burden',
  'Ensure secure handling of IT assets',
  'Receive structured documentation and certification',
  'Manage single-site and multi-location disposal efficiently',
]

const auctionPlatforms = [
  'MSTC',
  'Ariba',
  'Matexnet',
  'Mjunction',
  'A-One Salasar',
  'Other auction and procurement platforms',
]

const testimonials = [
  {
    quote:
      'Sunrup managed our entire e-waste disposal process seamlessly. Their documentation support and reverse logistics coordination made the engagement highly convenient for our team.',
    name: 'Placeholder Name',
    designation: 'IT Director',
    organization: 'Public Sector Undertaking',
  },
  {
    quote:
      'We needed a reliable partner for secure data destruction and compliant e-waste disposal across multiple locations. Sunrup delivered on both fronts with professionalism and reliability.',
    name: 'Placeholder Name',
    designation: 'Chief Information Officer',
    organization: 'Leading Financial Institution',
  },
  {
    quote:
      'The Green Recycling Certificate and compliance documentation support were exactly what our organization needed. Sunrup made the process straightforward and well-structured.',
    name: 'Placeholder Name',
    designation: 'Administration Head',
    organization: 'Educational Institution',
  },
]

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-forest-400 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-forest-300 blur-3xl" />
        </div>
        <div className="container-wide relative z-10 py-24 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-700/50 border border-forest-600/30 text-forest-200 text-sm font-medium mb-6">
              <Shield className="w-4 h-4" />
              Compliant &middot; Secure &middot; Sustainable
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-bold text-white leading-tight tracking-tight text-balance">
              Compliant E-Waste Management & IT Asset Lifecycle Solutions Across
              India
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-forest-200 leading-relaxed max-w-2xl">
              Sunrup Pvt Ltd helps government bodies, PSUs, banks, MNCs, and
              institutions manage obsolete IT assets and e-waste through secure,
              compliant, and environmentally responsible disposal solutions.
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
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                Schedule an Assessment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TRUST BADGE STRIP ============ */}
      <TrustBadgeStrip />

      {/* ============ INTRO / TRUST ============ */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-lg">
              Trusted Partner for Responsible E-Waste Disposal
            </h2>
            <div className="mt-6 h-1 w-16 rounded-full bg-forest-600 mx-auto" />
            <p className="mt-8 body-lg text-charcoal-500">
              Sunrup Pvt Ltd is a trusted partner in environmentally responsible
              e-waste management and IT asset lifecycle services. With a strong
              operational presence across India, we support organizations in
              disposing obsolete IT assets and electronic waste through
              compliant, secure, and sustainable processes.
            </p>
            <p className="mt-4 body-base text-charcoal-500">
              Our solutions are designed to help organizations meet regulatory
              obligations, protect sensitive data, simplify disposal logistics,
              and contribute to a more sustainable future.
            </p>
          </div>
        </div>
      </section>

      {/* ============ ABOUT SUMMARY ============ */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="heading-lg">About Sunrup</h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-forest-600" />
              <p className="mt-6 body-base text-charcoal-500">
                Sunrup works through authorized and compliant recycling
                partners, following the E-Waste (Management) Rules, 2016 and
                industry best practices for safe and responsible recycling.
              </p>
              <p className="mt-4 body-base text-charcoal-500">
                We provide end-to-end e-waste management solutions covering
                sourcing, evaluation, reverse logistics, documentation support,
                secure disposal, and certification. Our approach is built on
                transparency, regulatory compliance, operational reliability,
                and environmental responsibility.
              </p>
              <p className="mt-4 body-base text-charcoal-500">
                We serve a broad range of institutions including Public Sector
                Undertakings, Government Departments, Banks, Multinational
                Corporations, and Educational Institutions.
              </p>
              <div className="mt-8">
                <Button href="/about" variant="outline" size="md">
                  Learn More About Us
                </Button>
              </div>
            </div>
            <div className="bg-forest-50 rounded-2xl p-8 lg:p-10 border border-forest-100">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'PAN India', sublabel: 'Operations', icon: Globe2 },
                  {
                    label: 'Authorized',
                    sublabel: 'Recycling Partners',
                    icon: Shield,
                  },
                  {
                    label: 'Compliant',
                    sublabel: 'Disposal Process',
                    icon: ClipboardCheck,
                  },
                  {
                    label: 'Green',
                    sublabel: 'Certification',
                    icon: Leaf,
                  },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-forest-100 text-forest-700 mb-3">
                      <item.icon className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <p className="font-bold text-charcoal-950">{item.label}</p>
                    <p className="text-sm text-charcoal-500">{item.sublabel}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ EXPERTISE ============ */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeader
            title="Our Core Expertise"
            subtitle="Comprehensive capabilities in e-waste management, compliance, and IT asset lifecycle services."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {expertise.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 border border-gray-100"
              >
                <CheckCircle2
                  className="w-5 h-5 text-forest-600 flex-shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <span className="text-[15px] text-charcoal-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide">
          <SectionHeader
            title="Our Services"
            subtitle="End-to-end e-waste management and IT asset lifecycle solutions designed for institutional and enterprise requirements."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 7).map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/services" variant="outline">
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeader
            title="Why Organizations Choose Sunrup"
            subtitle="A reliable partner committed to compliance, security, and operational convenience."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item) => (
              <FeatureCard
                key={item.title}
                title={item.title}
                description={item.description}
                icon={item.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============ COMPLIANCE HIGHLIGHTS ============ */}
      <section className="section-padding bg-forest-900 text-white">
        <div className="container-wide">
          <SectionHeader
            title="Compliance & Responsible Processing"
            subtitle="Our processes are structured to support lawful, transparent, and environmentally sound disposal of e-waste and obsolete IT equipment."
            light
          />
          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-forest-200 leading-relaxed text-center">
              We work with authorized recycling networks and support clients
              with documentation, traceability, and responsible handling
              practices. This helps organizations reduce compliance risk while
              ensuring their e-waste is managed in a secure and sustainable
              manner.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {complianceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-forest-800/50 border border-forest-700/30"
              >
                <CheckCircle2
                  className="w-5 h-5 text-forest-400 flex-shrink-0"
                  strokeWidth={2}
                />
                <span className="text-sm text-forest-100">{area}</span>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button
              href="/compliance"
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              Learn More About Compliance
            </Button>
          </div>
        </div>
      </section>

      {/* ============ INDUSTRIES ============ */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide">
          <SectionHeader
            title="Industries We Serve"
            subtitle="Sunrup supports a wide range of institutional and enterprise clients with scalable and compliant e-waste management solutions."
          />
          <div className="grid md:grid-cols-2 gap-5">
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

      {/* ============ DATA SECURITY ============ */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg">
                Secure Disposal with Data Protection in Mind
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-forest-600" />
              <p className="mt-6 body-base text-charcoal-500">
                Obsolete IT assets often contain business-critical and sensitive
                information. That is why our services include secure data wiping
                and on-site hard disk shredding options to help organizations
                maintain control over confidential data during disposal.
              </p>
              <p className="mt-4 body-base text-charcoal-500">
                Our handling process is designed to support secure movement,
                controlled processing, and responsible destruction of storage
                media as required.
              </p>
              <div className="mt-8">
                <Button href="/services" variant="secondary">
                  Explore Data Security Services
                </Button>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 lg:p-10 border border-gray-100">
              <div className="space-y-5">
                {[
                  {
                    icon: Lock,
                    title: 'Secure Data Wiping',
                    desc: 'Controlled erasure processes for information security compliance.',
                  },
                  {
                    icon: Shield,
                    title: 'On-Site Hard Disk Shredding',
                    desc: 'Physical destruction at your premises for complete data elimination.',
                  },
                  {
                    icon: ClipboardCheck,
                    title: 'Destruction Certification',
                    desc: 'Documentation and certificates issued upon completion of destruction.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-forest-50 text-forest-700 flex items-center justify-center">
                      <item.icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-charcoal-950 mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-charcoal-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide">
          <SectionHeader
            title="Our Standard Process"
            subtitle="A structured, transparent process designed for institutional and enterprise requirements."
          />
          <ProcessTimeline steps={processSteps} />
          <div className="mt-12 text-center">
            <Button href="/process" variant="outline">
              View Detailed Process
            </Button>
          </div>
        </div>
      </section>

      {/* ============ VALUE / BENEFITS ============ */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeader
            title="Helping Organizations Manage E-Waste Better"
            subtitle="Practical benefits for organizations looking to improve their e-waste disposal and IT asset management outcomes."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 p-4 rounded-lg bg-forest-50 border border-forest-100"
              >
                <CheckCircle2
                  className="w-5 h-5 text-forest-600 flex-shrink-0"
                  strokeWidth={2}
                />
                <span className="text-[15px] text-charcoal-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ AUCTION PARTICIPATION ============ */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-forest-50 text-forest-700 mb-6">
              <Gavel className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <h2 className="heading-lg">
              Experience Across Leading Disposal Platforms
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-forest-600 mx-auto" />
            <p className="mt-6 body-base text-charcoal-500">
              We actively participate in e-waste and scrap disposal
              opportunities across major industry platforms. This gives us strong
              familiarity with institutional disposal processes, documentation
              expectations, and commercial execution requirements.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {auctionPlatforms.map((platform) => (
                <span
                  key={platform}
                  className="px-5 py-2.5 rounded-lg bg-white border border-gray-200 text-sm font-medium text-charcoal-700 shadow-sm"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ SUSTAINABILITY ============ */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-forest-50 text-forest-700 mb-6">
              <Recycle className="w-7 h-7" strokeWidth={1.5} />
            </div>
            <h2 className="heading-lg">Driving Responsible Resource Recovery</h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-forest-600 mx-auto" />
            <p className="mt-6 body-lg text-charcoal-500">
              Responsible e-waste management is not only a compliance requirement
              but also an environmental necessity. Through structured disposal,
              recycling, and refurbishment support, Sunrup helps organizations
              contribute to better resource recovery and reduced environmental
              impact.
            </p>
            <p className="mt-4 body-base text-charcoal-500">
              Our goal is to make sustainable disposal practical, compliant, and
              operationally convenient for every client.
            </p>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide">
          <SectionHeader
            title="What Our Partners Say"
            subtitle="Feedback from institutional and enterprise clients we have had the privilege of working with."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-charcoal-400 italic">
            Testimonials shown are representative placeholders and will be
            updated with verified client feedback.
          </p>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeader
            title="Frequently Asked Questions"
            subtitle="Common questions about our e-waste management and IT asset disposal services."
          />
          <div className="max-w-3xl mx-auto">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <CTABanner
        title="Looking to Dispose Obsolete IT Assets or E-Waste?"
        description="Share your list of obsolete IT assets or e-waste materials, and our team will assist you with assessment, proposal, pickup coordination, and compliant processing."
      />
    </>
  )
}
