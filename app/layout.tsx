import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Sunrup Pvt Ltd | E-Waste Management & IT Asset Lifecycle Solutions',
    template: '%s | Sunrup Pvt Ltd',
  },
  description:
    'Sunrup Pvt Ltd is a trusted partner for compliant e-waste management, IT asset lifecycle services, secure disposal, data destruction, reverse logistics, and sustainability-focused recycling solutions across India.',
  keywords: [
    'e-waste management',
    'IT asset disposal',
    'e-waste recycling India',
    'data destruction',
    'reverse logistics',
    'green recycling certificate',
    'e-waste compliance',
    'IT asset lifecycle',
    'secure data wiping',
    'hard disk shredding',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sunrup Pvt Ltd',
    title: 'Sunrup Pvt Ltd | E-Waste Management & IT Asset Lifecycle Solutions',
    description:
      'Trusted partner for compliant e-waste management, IT asset lifecycle services, secure disposal, and reverse logistics across India.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        <main className="pt-16 lg:pt-[72px]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
