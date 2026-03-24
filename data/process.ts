export interface ProcessStep {
  step: number
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Asset List Sharing',
    description:
      'The client shares the list of obsolete IT assets, e-waste, or battery waste available for disposal.',
  },
  {
    step: 2,
    title: 'Site Inspection / Assessment',
    description:
      'Our technical team may conduct a site visit or evaluation, if required, to understand asset condition and scope.',
  },
  {
    step: 3,
    title: 'Commercial Proposal',
    description:
      'A proposal is submitted based on asset evaluation, category, quantity, and logistics requirement.',
  },
  {
    step: 4,
    title: 'Approval & Invoice',
    description:
      'Upon confirmation, the required commercial and process documentation is completed and invoicing is initiated as applicable.',
  },
  {
    step: 5,
    title: 'Payment Processing',
    description:
      'Payment is processed through standard channels such as NEFT / RTGS, depending on transaction terms.',
  },
  {
    step: 6,
    title: 'Pickup & Logistics',
    description:
      'Our team coordinates pickup, reverse logistics, and movement of materials through approved channels.',
  },
  {
    step: 7,
    title: 'Recycling & Certification',
    description:
      'After processing, a Green Recycling Certificate is issued within approximately 25–40 days.',
  },
]
