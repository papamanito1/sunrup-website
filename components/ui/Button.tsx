import Link from 'next/link'
import { cn } from '@/lib/cn'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
}

const variants = {
  primary:
    'bg-forest-700 hover:bg-forest-800 text-white shadow-sm hover:shadow-md',
  secondary:
    'bg-forest-50 hover:bg-forest-100 text-forest-800 border border-forest-200',
  outline:
    'border-2 border-forest-700 text-forest-700 hover:bg-forest-50',
  ghost:
    'text-forest-700 hover:bg-forest-50 hover:text-forest-800',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  onClick,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:ring-offset-2',
    variants[variant],
    sizes[size],
    className
  )

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}
