# Sunrup Pvt Ltd — Corporate Website

A premium, responsive corporate website for **Sunrup Pvt Ltd**, an India-based company offering compliant e-waste management, IT asset lifecycle services, secure disposal, data destruction, reverse logistics, refurbishment, and sustainability-focused recycling solutions.

## Tech Stack

- **Next.js 14+** with App Router
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** icons
- Fully responsive (desktop, tablet, mobile)
- SEO-optimized with metadata on every page

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm (comes with Node.js)

### Installation

```bash
cd sunrup-website
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
sunrup-website/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (navbar + footer)
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About Us
│   ├── services/page.tsx   # Services
│   ├── compliance/page.tsx # Compliance
│   ├── process/page.tsx    # Process
│   ├── industries/page.tsx # Industries We Serve
│   ├── contact/page.tsx    # Contact Us
│   └── globals.css         # Global styles + Tailwind
├── components/
│   ├── layout/             # Navbar, Footer
│   └── ui/                 # Reusable UI components
├── data/                   # Content data files
├── lib/                    # Utilities (cn helper)
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
└── package.json
```

## Where to Update

### Company Details
- **Site config** (name, email, phone, address): `data/siteConfig.ts`
- **Navigation links**: `data/navigation.ts`

### Content
- **Services**: `data/services.ts`
- **Industries**: `data/industries.ts`
- **Process steps**: `data/process.ts`
- **FAQ**: `data/faq.ts`
- **Page-specific content**: each `app/*/page.tsx` file

### Branding & Colors
- **Color palette**: `tailwind.config.ts` → `theme.extend.colors.forest` (primary green) and `charcoal` (dark gray)
- **Font**: `app/layout.tsx` → Inter from Google Fonts (change the import to use a different font)
- **Global styles**: `app/globals.css`

### Placeholders to Replace
- **Contact info**: Update email, phone, address in `data/siteConfig.ts`
- **Social links**: Update LinkedIn/Twitter URLs in `data/siteConfig.ts`
- **Testimonials**: Replace placeholder testimonials in `app/page.tsx`
- **Certifications**: Add actual documents/links in `app/compliance/page.tsx`
- **Map embed**: Replace the map placeholder div in `app/contact/page.tsx` with an actual Google Maps embed
- **WhatsApp CTA**: Replace the `#` href with actual WhatsApp link in `app/contact/page.tsx`
- **Logo**: Replace the Leaf icon in Navbar/Footer with your actual logo

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Full landing page with all key sections |
| About Us | `/about` | Company background, mission, values |
| Services | `/services` | All service offerings with detail |
| Compliance | `/compliance` | Regulatory alignment and certifications |
| Process | `/process` | 7-step disposal workflow |
| Industries | `/industries` | Sectors served with tailored descriptions |
| Contact Us | `/contact` | Inquiry form and contact details |
