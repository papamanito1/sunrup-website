import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

interface ServiceCardProps {
  title: string
  description: string
  icon: LucideIcon
  className?: string
}

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        'group bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm hover:shadow-md transition-all duration-300',
        className
      )}
    >
      <div className="mb-5 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-forest-50 text-forest-700 group-hover:bg-forest-100 transition-colors duration-300">
        <Icon className="w-7 h-7" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-charcoal-950 mb-3">{title}</h3>
      <p className="text-charcoal-500 leading-relaxed text-[15px]">
        {description}
      </p>
    </div>
  )
}
