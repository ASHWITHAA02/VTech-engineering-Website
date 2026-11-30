# V TECH ENGINEERING – Premium Industrial 3D Website

**YOUR VIBRATION SOLUTION EXPERT**  
*ELIMINATING VIBRATION, ENHANCING PERFORMANCE.*

A high-performance, futuristic 3D industrial engineering website designed and built for **V Tech Engineering** (Coimbatore, India) — manufacturers of high-performance anti-vibration mounts and vibration isolation solutions.

Built for seamless, zero-cost deployment on **Vercel** with full static page generation, serverless enquiry routing via Resend, and instant WhatsApp enquiry fallbacks.

---

## 🌟 Key Highlights

- **Aesthetic Industrial Engineering Branding**: Designed with dark metallic textures (`#101719`, `#193B3A`), glowing cyan accents (`#36D5D0`), glassmorphic panels, and technical blueprints.
- **Interactive 3D Anti-Vibration Mount**: Built with Three.js / React Three Fiber with procedural elastomeric core, cast steel base flange, metallic bell hood, cyan active isolation ring, orbital metallic rings, and mouse-responsive parallax.
- **Real Catalogue Products**: Features all 21 product series faithfully extracted from the official V Tech Engineering catalogues (VT-SA, VT-GB, VT-B, VT-RH, VT-M, VT-A, VT-PC, VT-WM, VT-J, VT-RB, VT-HF, VT-C, VT-G, VT-I, VT-U Mount, LX Wedge Mounts, LX HF, LX CF, LX Compac, LX GL, LX U-Shear).
- **Interactive Catalogue**: Live search, multi-category filtering (V Tech Series, Latex Q Series, Heavy-Duty, Precision, Mobile), and dynamic detail pages (`/products/[id]`) with technical specs, dimensions, load capacities, and instant pre-filled RFQ forms.
- **Direct Catalogue Downloads**: Real, authentic PDF catalogues hosted in `public/catalogues/` accessible directly without login:
  - *V Tech Engineering – Complete Product Catalogue* (56 pages)
  - *V Tech Engineering – Company and Latex Q Product Catalogue* (8 pages)
- **Dual-Channel Lead Generation**:
  1. **Automated Serverless Email**: Powered by Resend API with comprehensive customer data and instant confirmation to the customer.
  2. **WhatsApp Direct Connect**: Instant WhatsApp button (`+91 99408 88935`) pre-filling the exact product, company, and application requirements.
  3. **Zero-Configuration Fallback**: If email credentials are not yet configured, visitors are smoothly prompted with an instant WhatsApp submission link without data loss or fake success messages.
- **100% Free & Open-Source Stack**: No paid databases, no paid animation libraries, and 100% compatible with Vercel's free tier.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom industrial color palette & typography
- **3D Graphics**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms & Validation**: React Hook Form, Zod
- **Email Delivery**: Resend API (Serverless route at `/api/enquiry`)
- **Deployment**: Vercel

---

## 📁 Project Structure

```
v-tech-engineering/
├── public/
│   ├── catalogues/              # Authentic downloadable PDF catalogues
│   │   ├── v-tech-engineering-complete-product-catalogue.pdf
│   │   └── v-tech-engineering-latex-q-catalogue.pdf
│   └── images/
│       ├── logo/                # SVG & PNG brand assets
│       ├── hero/                # 3D renderings & engineering imagery
│       ├── products/            # 21 high-resolution product photos
│       └── catalogues/          # PDF preview covers
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Root layout with SEO metadata & navbar/footer
│   │   ├── page.tsx             # Full-featured interactive homepage
│   │   ├── about/               # Engineering capabilities, quality, & pillars
│   │   ├── products/            # Searchable & filterable catalogue
│   │   │   └── [id]/            # Individual product detail pages
│   │   ├── industries/          # 10 industrial sectors served
│   │   ├── custom-solutions/    # Custom compounding & dimension engineering
│   │   ├── contact/             # Contact page with click-to-call, maps, & enquiry
│   │   ├── api/enquiry/         # Serverless email submission endpoint
│   │   ├── sitemap.ts           # Dynamic XML sitemap generator
│   │   └── robots.ts            # Crawler directives
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky transparent-to-solid navigation
│   │   ├── Footer.tsx           # Premium industrial footer
│   │   ├── Hero.tsx             # Full-screen hero section
│   │   ├── ThreeDHeroMount.tsx  # Three.js 3D rotating mount model
│   │   ├── VibrationWave.tsx    # Animated harmonic waveforms
│   │   ├── EngineeringStability.tsx # 4 core capability cards
│   │   ├── CompanyOverview.tsx  # Industrial focus & customization
│   │   ├── ProductCard.tsx      # Interactive product card
│   │   ├── ProductGrid.tsx      # Filterable catalogue grid
│   │   ├── CatalogueSection.tsx # Downloadable PDF preview cards
│   │   ├── CustomSolutionsSection.tsx # Application customization showcase
│   │   ├── EnquiryForm.tsx      # Comprehensive multi-field RFQ form
│   │   ├── ContactFormWrapper.tsx # Suspense-wrapped enquiry handler
│   │   └── WhatsAppButton.tsx   # Persistent floating WhatsApp contact button
│   ├── data/
│   │   ├── products.ts          # Complete 21-product technical dataset
│   │   └── industries.ts        # 10 application sectors dataset
│   └── lib/
│       ├── email.ts             # Resend email templates & dispatcher
│       ├── validation.ts        # Zod validation schema
│       └── utils.ts             # Tailwind class merging
├── .env.example                 # Environment variables template
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## ⚙️ Environment Variables Setup

Copy `.env.example` to `.env.local` for local development or configure them in your **Vercel Project Settings > Environment Variables**:

```bash
# Resend API Key (Free tier at https://resend.com)
RESEND_API_KEY=re_your_api_key_here

# Recipient Email for Leads
CONTACT_EMAIL=vtechengg24@gmail.com

# Sender Email (Use your verified domain or Resend's test sender)
FROM_EMAIL=V Tech Engineering <onboarding@resend.dev>

# WhatsApp Contact Number (without '+' or leading zero)
NEXT_PUBLIC_WHATSAPP_NUMBER=919940888935

# Production Site URL
NEXT_PUBLIC_SITE_URL=https://v-tech-engineering.vercel.app
```

> **Note**: If `RESEND_API_KEY` is not set, the form will gracefully indicate that email service is in development mode and will provide a direct 1-click WhatsApp transfer containing all the filled enquiry data so no business lead is ever lost.

---

## 🚀 Getting Started Locally

```bash
# 1. Clone or navigate into the project directory
cd v-tech-engineering

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

---

## 🏗️ Production Build & Verification

```bash
# Run production Next.js build
npm run build

# Start production server locally
npm run start
```

---

## 🚢 Deploying to Vercel (Free Hosting)

1. Push this repository to **GitHub**, **GitLab**, or **Bitbucket**.
2. Log into [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import the repository.
4. Set the Framework Preset to **Next.js**.
5. Add the Environment Variables from `.env.example` (`RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL`).
6. Click **Deploy**. Vercel will build and deploy the site on a free `*.vercel.app` domain with free SSL.

---

## 🏢 Contact Information

- **Company**: V TECH ENGINEERING
- **Tagline**: YOUR VIBRATION SOLUTION EXPERT
- **Phone**: +91 99408 88935
- **Email**: vtechengg24@gmail.com
- **Factory Address**: #73, 3rd Cross, TGK Nagar, Near Ananda Garden, Thoppampatti, Coimbatore – 641017, Tamil Nadu, India.
