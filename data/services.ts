import {
  Recycle,
  BatteryCharging,
  Monitor,
  HardDrive,
  ShieldCheck,
  Truck,
  Users,
  FileText,
  ClipboardList,
  UserCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Service {
  title: string
  description: string
  icon: LucideIcon
  slug: string
}

export const services: Service[] = [
  {
    title: 'E-Waste Recycling & Disposal',
    description:
      'Environmentally responsible recycling and disposal of obsolete electronic equipment in line with compliance requirements and industry best practices.',
    icon: Recycle,
    slug: 'e-waste-recycling',
  },
  {
    title: 'Battery Waste Management',
    description:
      'Safe and structured handling of battery waste through compliant processing channels.',
    icon: BatteryCharging,
    slug: 'battery-waste',
  },
  {
    title: 'IT Asset Refurbishment & Lifecycle Management',
    description:
      'Assessment, refurbishment, redeployment support, and responsible end-of-life management of IT assets.',
    icon: Monitor,
    slug: 'it-asset-refurbishment',
  },
  {
    title: 'On-Site Hard Disk Shredding',
    description:
      'Physical destruction of hard drives at site to ensure complete data destruction where required.',
    icon: HardDrive,
    slug: 'hard-disk-shredding',
  },
  {
    title: 'Secure Data Wiping',
    description:
      'Controlled data erasure processes designed to support information security and internal compliance policies.',
    icon: ShieldCheck,
    slug: 'data-wiping',
  },
  {
    title: 'Reverse Logistics Management',
    description:
      'Pickup, packaging, transport coordination, and movement of e-waste from site to processing locations across India.',
    icon: Truck,
    slug: 'reverse-logistics',
  },
  {
    title: 'Membership & Collection Programs',
    description:
      'PAN India e-waste collection and membership-based disposal support for organizations with recurring requirements.',
    icon: Users,
    slug: 'membership-collection',
  },
  {
    title: 'EPR / PRO Support',
    description:
      'Extended Producer Responsibility and Producer Responsibility Organisation support services for compliance with regulatory obligations.',
    icon: FileText,
    slug: 'epr-pro-support',
  },
  {
    title: 'Documentation Support',
    description:
      'Assistance with statutory documentation including Form 2, Form 3, Form 6, Form 10, and related records.',
    icon: ClipboardList,
    slug: 'documentation-support',
  },
  {
    title: 'Vendor Empanelment Support',
    description:
      'Support for organisations seeking vendor empanelment for e-waste disposal programs and institutional disposal requirements.',
    icon: UserCheck,
    slug: 'vendor-empanelment',
  },
]
