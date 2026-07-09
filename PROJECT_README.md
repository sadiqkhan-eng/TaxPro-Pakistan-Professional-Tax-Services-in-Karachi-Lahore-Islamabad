# TaxPro Pakistan - Modern Tax SaaS Platform

A modern, scalable SaaS-based tax consultancy platform built with Next.js 16, designed specifically for the Pakistani market.

## 🚀 Features

### Core Functionality
- **Smart Tax Calculator** - FY 2024-25 compliant income tax calculator with real-time calculations
- **Service Pages** - Comprehensive tax services (Income Tax, Sales Tax, Corporate Tax, etc.)
- **Pricing Plans** - Transparent pricing with Individual, Business, and Enterprise tiers
- **Blog System** - SEO-optimized blog for tax insights and updates
- **Contact System** - Multi-city office locations (Karachi, Lahore, Islamabad)

### User Experience
- **Dark Mode** - Full dark mode support with manual toggle
- **Responsive Design** - Mobile-first, works perfectly on all devices
- **WhatsApp Integration** - Floating WhatsApp button for instant support
- **Fast Performance** - Built with Next.js 16 and Turbopack
- **Accessibility** - WCAG compliant components

### Technical Features
- **TypeScript** - Full type safety
- **Tailwind CSS 4** - Modern styling with dark mode
- **Modular Architecture** - Reusable components and clean code structure
- **SEO Optimized** - Meta tags, Open Graph, location-based keywords
- **Production Ready** - Error handling, loading states, 404 page

## 📁 Project Structure

```
tax-1/
├── app/
│   ├── blog/              # Blog listing page
│   ├── calculator/        # Tax calculator
│   ├── contact/           # Contact form & offices
│   ├── pricing/           # Pricing plans
│   ├── services/          # Services overview
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Homepage
│   ├── loading.tsx        # Loading state
│   └── not-found.tsx      # 404 page
├── components/
│   ├── layout/
│   │   ├── Header.tsx     # Navigation header
│   │   └── Footer.tsx     # Site footer
│   ├── sections/
│   │   ├── Hero.tsx       # Homepage hero
│   │   ├── Features.tsx   # Features grid
│   │   ├── Testimonials.tsx
│   │   └── CTA.tsx        # Call-to-action
│   └── ui/
│       ├── Button.tsx     # Reusable button
│       ├── Card.tsx       # Card component
│       ├── Container.tsx  # Layout container
│       ├── ThemeToggle.tsx
│       └── WhatsAppButton.tsx
├── lib/
│   ├── taxCalculations.ts # Tax calculation logic
│   └── ThemeContext.tsx   # Theme provider
└── types/                 # TypeScript types
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16.2.4 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI**: Custom components with Tailwind
- **Icons**: Heroicons (inline SVG)
- **Fonts**: Inter (Google Fonts)

## 🚦 Getting Started

### Prerequisites
- Node.js 20+ 
- npm or yarn

### Installation

1. Install dependencies
```bash
npm install
```

2. Run development server
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Update Tax Slabs
Edit `lib/taxCalculations.ts` to update tax slabs for new fiscal years.

### Change Branding
- Logo: Update the "T" icon in `components/layout/Header.tsx`
- Colors: Modify Tailwind colors in `tailwind.config.ts`
- Company name: Search and replace "TaxPro" across the project

### WhatsApp Number
Update the phone number in `components/ui/WhatsAppButton.tsx`:
```typescript
const phoneNumber = '923001234567'; // Your number
```

### Office Locations
Edit office details in `app/contact/page.tsx`

## 📱 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, features, testimonials, CTA |
| Services | `/services` | All tax services with pricing |
| Calculator | `/calculator` | Interactive tax calculator |
| Pricing | `/pricing` | Pricing plans and FAQs |
| Blog | `/blog` | Tax insights and articles |
| Contact | `/contact` | Contact form and offices |

## 🎯 SEO & Marketing

### Keywords Targeted
- tax services pakistan
- income tax karachi
- tax consultant lahore
- sales tax filing
- corporate tax pakistan
- tax calculator pakistan

### Location Focus
- Karachi
- Lahore
- Islamabad
- Pakistan (nationwide)

## 🔒 Security Features

- Input validation on forms
- Secure calculation logic
- No sensitive data storage
- HTTPS ready

## 📈 Performance

- Server-side rendering (SSR)
- Optimized images
- Code splitting
- Fast page loads with Turbopack

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📊 Future Enhancements

- [ ] User authentication
- [ ] Dashboard for clients
- [ ] Document upload system
- [ ] Payment integration (JazzCash/EasyPaisa)
- [ ] FBR e-filing integration
- [ ] Multilingual support (Urdu)
- [ ] Email notifications
- [ ] Admin panel

---

Built with ❤️ for Pakistani businesses
