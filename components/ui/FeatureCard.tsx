import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

interface FeatureCardProps {
  title: string
  description: string
  icon: LucideIcon
  className?: string
}

export default function FeatureCard({
  title,
  description,
  icon: Icon,
  className,
}: FeatureCardProps) {
  return (
    <div className={cn('flex items-start gap-4', className)}>
      <div className="flex-shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-forest-50 text-forest-700">
        <Icon className="w-5 h-5" strokeWidth={1.8} />
      </div>
      <div>
        <h3 className="font-semibold text-charcoal-950 mb-1">{title}</h3>
        <p className="text-charcoal-500 text-[15px] leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}
