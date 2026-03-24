import type { ProcessStep } from '@/data/process'
import { cn } from '@/lib/cn'

interface ProcessTimelineProps {
  steps: ProcessStep[]
  className?: string
}

export default function ProcessTimeline({
  steps,
  className,
}: ProcessTimelineProps) {
  return (
    <div className={cn('relative', className)}>
      <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-forest-200 -translate-x-1/2" />

      <div className="space-y-8 lg:space-y-12">
        {steps.map((step, index) => {
          const isEven = index % 2 === 0

          return (
            <div
              key={step.step}
              className={cn(
                'relative lg:grid lg:grid-cols-2 lg:gap-12 items-center'
              )}
            >
              {/* Mobile & Tablet layout */}
              <div className="lg:hidden flex gap-4">
                <div className="flex-shrink-0 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-forest-700 text-white flex items-center justify-center font-bold text-sm">
                    {step.step}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-px h-full bg-forest-200 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-semibold text-charcoal-950 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-charcoal-500 leading-relaxed text-[15px]">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Desktop layout */}
              <div
                className={cn(
                  'hidden lg:block',
                  isEven ? 'text-right pr-12' : 'lg:col-start-2 pl-12'
                )}
              >
                <h3 className="text-lg font-semibold text-charcoal-950 mb-2">
                  {step.title}
                </h3>
                <p className="text-charcoal-500 leading-relaxed text-[15px]">
                  {step.description}
                </p>
              </div>

              {!isEven && <div className="hidden lg:block" />}

              <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-forest-700 text-white items-center justify-center font-bold text-sm shadow-lg shadow-forest-700/20">
                {step.step}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
