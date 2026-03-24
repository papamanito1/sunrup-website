'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Leaf } from 'lucide-react'
import { navLinks } from '@/data/navigation'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/cn'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-white'
      )}
    >
      <div className="container-wide">
        <nav className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 bg-forest-700 rounded-lg flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div className="leading-tight">
              <span className="block text-lg font-bold text-charcoal-950 tracking-tight">
                Sunrup
              </span>
              <span className="block text-[10px] font-medium text-charcoal-400 tracking-wider uppercase">
                Pvt Ltd
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200',
                  pathname === link.href
                    ? 'text-forest-700 bg-forest-50'
                    : 'text-charcoal-600 hover:text-forest-700 hover:bg-gray-50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button href="/contact" size="sm">
              Request a Proposal
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 -mr-2 text-charcoal-600 hover:text-charcoal-900"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-0 top-16 bg-white z-40 transition-all duration-300',
          mobileOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        )}
      >
        <div className="container-wide py-4 flex flex-col h-full">
          <div className="flex-1 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block px-4 py-3 text-base font-medium rounded-lg transition-colors',
                  pathname === link.href
                    ? 'text-forest-700 bg-forest-50'
                    : 'text-charcoal-700 hover:bg-gray-50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="py-6 border-t border-gray-100">
            <Button href="/contact" className="w-full" size="lg">
              Request a Proposal
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
