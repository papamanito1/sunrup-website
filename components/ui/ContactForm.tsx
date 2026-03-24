'use client'

import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'
import Button from './Button'
import { cn } from '@/lib/cn'

const requirementOptions = [
  'E-Waste Disposal',
  'Battery Waste Disposal',
  'IT Asset Buyback',
  'Refurbishment',
  'Hard Disk Shredding',
  'Data Wiping',
  'Reverse Logistics',
  'Vendor Empanelment',
  'Other',
]

interface FormData {
  fullName: string
  organization: string
  email: string
  phone: string
  city: string
  requirement: string
  quantity: string
  message: string
}

const initialFormData: FormData = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  city: '',
  requirement: '',
  quantity: '',
  message: '',
}

export default function ContactForm({ className }: { className?: string }) {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        className={cn(
          'bg-white rounded-xl border border-gray-100 p-8 lg:p-12 shadow-sm text-center',
          className
        )}
      >
        <CheckCircle2 className="w-16 h-16 text-forest-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-charcoal-950 mb-2">
          Thank You for Your Inquiry
        </h3>
        <p className="text-charcoal-500 max-w-md mx-auto">
          We have received your requirement. Our team will review the details
          and get back to you within 1–2 business days.
        </p>
        <button
          onClick={() => {
            setSubmitted(false)
            setFormData(initialFormData)
          }}
          className="mt-6 text-forest-700 hover:text-forest-800 font-medium text-sm underline underline-offset-4"
        >
          Submit Another Inquiry
        </button>
      </div>
    )
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all duration-200 text-[15px]'

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'bg-white rounded-xl border border-gray-100 p-6 lg:p-8 shadow-sm',
        className
      )}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            Organization Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            required
            placeholder="Company / institution name"
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="work@organization.com"
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            City / Location
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City or region"
            className={inputClasses}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            Type of Requirement <span className="text-red-500">*</span>
          </label>
          <select
            name="requirement"
            value={formData.requirement}
            onChange={handleChange}
            required
            className={inputClasses}
          >
            <option value="">Select requirement type</option>
            {requirementOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            Approximate Material Quantity
          </label>
          <input
            type="text"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="e.g., 500 desktops, 200 laptops, 1000 kg e-waste"
            className={inputClasses}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-charcoal-700 mb-1.5">
            Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            placeholder="Describe your requirement or share any additional details..."
            className={cn(inputClasses, 'resize-none')}
          />
        </div>
      </div>
      <div className="mt-6">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <Send className="w-4 h-4 mr-2" />
          Submit Inquiry
        </Button>
      </div>
    </form>
  )
}
