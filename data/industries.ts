import {
  Building2,
  Landmark,
  Banknote,
  Globe,
  GraduationCap,
  Factory,
  MonitorSmartphone,
  Briefcase,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface Industry {
  title: string
  description: string
  icon: LucideIcon
}

export const industries: Industry[] = [
  {
    title: 'Public Sector Undertakings',
    description:
      'Structured e-waste disposal and IT asset lifecycle management aligned with government procurement and audit frameworks.',
    icon: Building2,
  },
  {
    title: 'Government Departments',
    description:
      'Compliant disposal of obsolete IT infrastructure with full documentation support and process transparency.',
    icon: Landmark,
  },
  {
    title: 'Banks & Financial Institutions',
    description:
      'Secure handling and certified destruction of IT assets containing sensitive financial data and customer information.',
    icon: Banknote,
  },
  {
    title: 'Multinational Corporations',
    description:
      'Scalable PAN India e-waste management solutions supporting global sustainability and compliance standards.',
    icon: Globe,
  },
  {
    title: 'Educational Institutions',
    description:
      'Cost-effective and compliant disposal of large-scale IT equipment across campuses and administrative locations.',
    icon: GraduationCap,
  },
  {
    title: 'Manufacturing Companies',
    description:
      'Industrial e-waste and electronic equipment disposal with reverse logistics support across manufacturing sites.',
    icon: Factory,
  },
  {
    title: 'IT & Technology Firms',
    description:
      'End-of-life management for servers, networking equipment, workstations, and data centre hardware.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Corporate Multi-Location Operations',
    description:
      'Centralized e-waste management coordination across multiple offices and branches nationwide.',
    icon: Briefcase,
  },
]
