import {
  ShieldCheck,
  MapPin,
  Lock,
  Award,
  Truck,
} from 'lucide-react'

const badges = [
  { label: 'Rules Aligned', icon: ShieldCheck },
  { label: 'PAN India Reach', icon: MapPin },
  { label: 'Secure Data Destruction', icon: Lock },
  { label: 'Green Certification', icon: Award },
  { label: 'Reverse Logistics Support', icon: Truck },
]

export default function TrustBadgeStrip() {
  return (
    <div className="bg-forest-50 border-y border-forest-100">
      <div className="container-wide py-6">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div
                key={badge.label}
                className="flex items-center gap-2.5 text-forest-800"
              >
                <Icon className="w-5 h-5 text-forest-600" strokeWidth={1.8} />
                <span className="text-sm font-medium whitespace-nowrap">
                  {badge.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
