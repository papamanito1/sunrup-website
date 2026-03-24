import type { Metadata } from 'next'
import {
  Gavel,
  Shield,
  ClipboardList,
  Award,
  Eye,
  Recycle,
  Handshake,
  FileSignature,
  FileText,
  FolderOpen,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import CTABanner from '@/components/ui/CTABanner'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Compliance | Secure & Responsible E-Waste Processing',
  description:
    'Sunrup Pvt Ltd ensures compliant e-waste disposal aligned with E-Waste (Management) Rules, 2016. Green Recycling Certificates, documentation support, and authorized processing.',
}

const complianceAreas = [
  {
    title: 'E-Waste (Management) Rules, 2016 alignment',
    description:
      'Structured processes aligned with statutory requirements for lawful e-waste handling and disposal.',
    icon: Gavel,
  },
  {
    title: 'Authorized recycling partners',
    description:
      'Engagement through approved recycling networks for compliant processing and traceability.',
    icon: Shield,
  },
  {
    title:
      'Documentation assistance (Form 2, Form 3, Form 6, Form 10 and related statutory records)',
    description:
      'Support with statutory forms and records to help clients maintain compliant documentation.',
    icon: ClipboardList,
  },
  {
    title: 'Green Recycling Certificate issuance',
    description:
      'Structured pathways toward Green Recycling Certificates after compliant processing.',
    icon: Award,
  },
  {
    title: 'Traceability and process transparency',
    description:
      'Clear visibility into handling steps and documentation for accountability and audits.',
    icon: Eye,
  },
  {
    title: 'Secure and environmentally sound disposal practices',
    description:
      'Responsible handling that supports data security expectations and environmental outcomes.',
    icon: Recycle,
  },
  {
    title: 'EPR and PRO support services',
    description:
      'Assistance with Extended Producer Responsibility and Producer Responsibility Organisation obligations.',
    icon: Handshake,
  },
]

const documentPlaceholders = [
  {
    title: 'Authorization Copies',
    note: 'Available upon request.',
    icon: FileSignature,
  },
  {
    title: 'Certificates',
    note: 'Document placeholder — will be updated.',
    icon: Award,
  },
  {
    title: 'Compliance Documents',
    note: 'Available upon request.',
    icon: FileText,
  },
  {
    title: 'Process Records',
    note: 'Document placeholder — will be updated.',
    icon: FolderOpen,
  },
]

export default function CompliancePage() {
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
              <Shield className="w-4 h-4" aria-hidden />
              Compliance & regulatory alignment
            </div>
            <h1 className="heading-xl text-white text-balance">
              Compliance & Responsible E-Waste Processing
            </h1>
            <p className="mt-6 body-lg text-forest-200 leading-relaxed max-w-2xl">
              Lawful, transparent, and environmentally sound disposal aligned
              with India&apos;s e-waste framework — with documentation support
              and authorized processing pathways.
            </p>
          </div>
        </div>
      </header>

      <section className="section-padding bg-white" aria-labelledby="compliance-intro-heading">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h2 id="compliance-intro-heading" className="sr-only">
              Compliance introduction
            </h2>
            <p className="body-lg text-charcoal-600 leading-relaxed">
              At Sunrup, compliance is central to every engagement. Our processes
              are structured to support lawful, transparent, and environmentally
              sound disposal of e-waste and obsolete IT equipment. We work with
              authorized recycling networks and support clients with
              documentation, traceability, and responsible handling practices.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-gray-50"
        aria-labelledby="compliance-areas-heading"
      >
        <div className="container-wide">
          <SectionHeader
            title="Compliance areas"
            subtitle="How we structure engagements around regulatory alignment, documentation, and responsible processing."
          />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0">
            {complianceAreas.map((area) => (
              <li key={area.title}>
                <article
                  className={cn(
                    'h-full rounded-2xl border border-gray-100 bg-white p-6 lg:p-8 shadow-sm',
                    'transition-shadow hover:shadow-md hover:border-forest-100'
                  )}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-forest-50 text-forest-700 mb-5">
                    <area.icon className="w-6 h-6" strokeWidth={1.6} aria-hidden />
                  </div>
                  <h3 className="text-lg font-semibold text-charcoal-950 mb-2 text-balance">
                    {area.title}
                  </h3>
                  <p className="text-[15px] text-charcoal-500 leading-relaxed">
                    {area.description}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section-padding bg-white"
        aria-labelledby="certifications-heading"
      >
        <div className="container-wide">
          <SectionHeader
            title="Certifications & compliance documents"
            subtitle="Representative document categories. Files and downloadable copies will be published here as they are finalized."
          />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 m-0">
            {documentPlaceholders.map((doc) => (
              <li key={doc.title}>
                <article className="h-full rounded-2xl border border-dashed border-forest-200 bg-forest-50/40 p-6 flex flex-col">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white text-forest-700 border border-forest-100 mb-4">
                    <doc.icon className="w-5 h-5" strokeWidth={1.6} aria-hidden />
                  </div>
                  <h3 className="font-semibold text-charcoal-950 mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-charcoal-500 mt-auto leading-relaxed">
                    {doc.note}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section-padding bg-forest-900 text-white"
        aria-labelledby="epr-pro-heading"
      >
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div id="epr-pro-heading">
                <SectionHeader
                  className="!mb-8 lg:!mb-10"
                  title="EPR & PRO support"
                  subtitle="Structured support for producer responsibility and organizational compliance programs."
                  centered={false}
                  light
                />
              </div>
              <p className="text-forest-100 leading-relaxed body-base">
                Sunrup provides support for Extended Producer Responsibility
                (EPR) and Producer Responsibility Organisation (PRO) compliance
                requirements. We assist organizations in meeting their regulatory
                obligations through proper documentation, authorized processing,
                and structured disposal frameworks.
              </p>
            </div>
            <div className="rounded-2xl bg-forest-800/50 border border-forest-700/40 p-8 lg:p-10">
              <ul className="space-y-4 list-none p-0 m-0">
                {[
                  'Documentation aligned with regulatory expectations',
                  'Authorized processing and recycling pathways',
                  'Structured disposal frameworks for institutional programs',
                  'Coordination support for traceability and records',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-forest-100 text-[15px]">
                    <Shield
                      className="w-5 h-5 text-forest-400 flex-shrink-0 mt-0.5"
                      strokeWidth={2}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Need compliance-aligned e-waste disposal?"
        description="Share your requirements and our team will guide you on documentation, logistics, and compliant processing."
      />
    </>
  )
}
