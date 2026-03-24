import Link from 'next/link'
import { Leaf, Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react'
import { navLinks } from '@/data/navigation'
import { siteConfig } from '@/data/siteConfig'

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-gray-300">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-forest-600 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="leading-tight">
                <span className="block text-lg font-bold text-white tracking-tight">
                  Sunrup
                </span>
                <span className="block text-[10px] font-medium text-gray-500 tracking-wider uppercase">
                  Pvt Ltd
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Trusted partner for compliant e-waste management, IT asset
              lifecycle services, secure disposal, and reverse logistics across
              India.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.linkedin}
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-charcoal-900 hover:bg-forest-700 flex items-center justify-center transition-colors duration-200"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.social.twitter}
                aria-label="Twitter"
                className="w-9 h-9 rounded-lg bg-charcoal-900 hover:bg-forest-700 flex items-center justify-center transition-colors duration-200"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                'E-Waste Recycling',
                'Battery Waste Management',
                'IT Asset Refurbishment',
                'Hard Disk Shredding',
                'Secure Data Wiping',
                'Reverse Logistics',
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-forest-500 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  {siteConfig.contact.email}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-forest-500 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  {siteConfig.contact.phone}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-forest-500 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  {siteConfig.contact.address}
                  <br />
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-900">
        <div className="container-wide py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-gray-600 italic">
            {siteConfig.footerTagline}
          </p>
        </div>
      </div>
    </footer>
  )
}
