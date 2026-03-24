import { cn } from '@/lib/cn'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

export default function SectionHeader({
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn(centered && 'text-center', 'mb-12 lg:mb-16', className)}>
      <h2
        className={cn(
          'heading-lg text-balance',
          light ? 'text-white' : 'text-charcoal-950'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 max-w-3xl body-lg',
            centered && 'mx-auto',
            light ? 'text-gray-300' : 'text-charcoal-500'
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          'mt-6 h-1 w-16 rounded-full',
          centered && 'mx-auto',
          light ? 'bg-forest-400' : 'bg-forest-600'
        )}
      />
    </div>
  )
}
