import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

interface IndustryCardProps {
  title: string
  description: string
  icon: LucideIcon
  className?: string
}

export default function IndustryCard({
  title,
  description,
  icon: Icon,
  className,
}: IndustryCardProps) {
  return (
    <div
      className={cn(
        'group flex items-start gap-5 bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-300',
        className
      )}
    >
      <div className="flex-shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-forest-50 text-forest-700 group-hover:bg-forest-100 transition-colors duration-300">
        <Icon className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-charcoal-950 mb-1.5">
          {title}
        </h3>
        <p className="text-charcoal-500 leading-relaxed text-[15px]">
          {description}
        </p>
      </div>
    </div>
  )
}
