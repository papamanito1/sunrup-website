import { Quote } from 'lucide-react'
import { cn } from '@/lib/cn'

interface TestimonialCardProps {
  quote: string
  name: string
  designation: string
  organization: string
  className?: string
}

export default function TestimonialCard({
  quote,
  name,
  designation,
  organization,
  className,
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm',
        className
      )}
    >
      <Quote className="w-8 h-8 text-forest-200 mb-4" strokeWidth={1.5} />
      <p className="text-charcoal-600 leading-relaxed mb-6 italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="border-t border-gray-100 pt-4">
        <p className="font-semibold text-charcoal-900 text-sm">{name}</p>
        <p className="text-charcoal-500 text-sm">
          {designation}, {organization}
        </p>
      </div>
    </div>
  )
}
