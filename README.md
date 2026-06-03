# Royal Kings Securities (RKS) — Corporate Website

A premium, full-featured corporate security services website built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** — Download from [nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js)

### Installation & Run

```bash
# 1. Open this folder in terminal
cd "C:\Users\Wazid\.gemini\antigravity\scratch\rks-website"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser at:
#    http://localhost:3000
```

---

## 📁 Project Structure

```
rks-website/
├── app/
│   ├── layout.tsx              # Root layout (navbar, footer, metadata)
│   ├── globals.css             # Global CSS + design tokens
│   ├── page.tsx                # Home page
│   ├── about/page.tsx          # About Us page
│   ├── services/page.tsx       # All 16 Services page
│   ├── clients/page.tsx        # Experience & Clients page
│   ├── gallery/page.tsx        # Masonry gallery page
│   └── contact/page.tsx        # Contact + FAQ page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky glass navbar + mobile menu
│   │   └── Footer.tsx          # Full footer
│   ├── home/
│   │   ├── HeroSection.tsx     # Full-screen hero with parallax
│   │   ├── StatsBar.tsx        # Animated statistics counters
│   │   ├── ServicesPreview.tsx # 4-card services teaser
│   │   ├── WhyChooseUs.tsx     # Feature blocks
│   │   ├── TestimonialsSection.tsx  # Client testimonials carousel
│   │   └── CTABanner.tsx       # Call-to-action section
│   ├── shared/
│   │   └── WhatsAppFAB.tsx     # Fixed WhatsApp floating button
│   └── contact/
│       ├── ContactForm.tsx     # Validated enquiry form (Zod + RHF)
│       └── FAQSection.tsx      # Accordion FAQ (8 questions)
├── lib/
│   └── utils.ts                # Tailwind class merge utility
├── public/
│   └── images/                 # AI-generated images
├── tailwind.config.ts          # Brand colors (Navy + Gold)
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎨 Pages

| Page | Route | Features |
|------|-------|---------|
| Home | `/` | Hero, Stats, Services Preview, Why Choose Us, Testimonials, CTA |
| About | `/about` | Company story, Mission/Vision, Values, Why RKS |
| Services | `/services` | All 16 service cards with icons |
| Clients | `/clients` | Stats, 12 client cards, Timeline |
| Gallery | `/gallery` | Masonry image grid, category filter |
| Contact | `/contact` | Form, Contact cards, Map, FAQ |

---

## 🛠 Tech Stack

- **Next.js 15** — App Router, Server Components
- **TypeScript** — Full type safety
- **Tailwind CSS v3** — Custom Navy/Gold design tokens
- **Framer Motion** — Page and scroll animations
- **React Hook Form + Zod** — Form validation
- **Lucide React** — Premium icons

---

## 📞 Company Information

- **Company**: Royal Kings Securities (RKS)
- **Phone**: +91 99838 31205
- **Location**: Jaipur, Rajasthan, India
- **Services**: Security Guards, PSOs, Bouncers, Gunmen, Event Security, Housekeeping, Valet and more

---

## 🏗 Production Build

```bash
npm run build
npm start
```

---

*© Royal Kings Securities. All Rights Reserved.*
