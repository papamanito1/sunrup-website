import Button from './Button'
import { cn } from '@/lib/cn'

interface CTABannerProps {
  title: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  className?: string
}

export default function CTABanner({
  title,
  description,
  primaryLabel = 'Submit Asset List',
  primaryHref = '/contact',
  secondaryLabel = 'Contact Our Team',
  secondaryHref = '/contact',
  className,
}: CTABannerProps) {
  return (
    <section
      className={cn(
        'bg-forest-900 section-padding relative overflow-hidden',
        className
      )}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-forest-400" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-forest-500" />
      </div>
      <div className="container-wide text-center relative z-10">
        <h2 className="heading-lg text-white text-balance">{title}</h2>
        {description && (
          <p className="mt-4 text-lg text-forest-200 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            href={primaryHref}
            variant="primary"
            size="lg"
            className="bg-white text-forest-900 hover:bg-gray-100 w-full sm:w-auto"
          >
            {primaryLabel}
          </Button>
          <Button
            href={secondaryHref}
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10 w-full sm:w-auto"
          >
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  )
}
