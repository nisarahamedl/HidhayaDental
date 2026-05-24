# Hidhaya Dental Clinic — Website

Static, SEO-optimized, mobile-first website for **Hidhaya Dental Clinic**, Villapuram, Madurai.

Built with **Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript**.
No third-party UI libraries, no icon libraries — all icons inline as SVG.

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To build for production:

```bash
npm run build
npm start
```

---

## Required images

Before deploying, drop these four images into `public/images/`:

| Filename               | Content                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `doctor photo.jpg`     | Professional headshot of Dr. K. Fowzil Hidhaya (used on `/about`)|
| `Image (16).jpg`       | Treatment room — two chairs with staff treating patients         |
| `Image (17).jpg`       | Two dental chairs (pink and green), empty room view              |
| `Image (19).jpg`       | Clinic exterior signboard lit up at night                        |

> Filenames (including the spaces and parentheses) must match exactly — they are referenced in the code.

Recommended specs:
- `doctor photo.jpg` — portrait orientation, ~1200×1500
- Gallery images — landscape, ~1600×1000, JPEG

---

## Pages

| Route             | File                              | Purpose                                |
| ----------------- | --------------------------------- | -------------------------------------- |
| `/`               | `app/page.tsx`                    | Home — hero, intro, highlights, CTA    |
| `/about`          | `app/about/page.tsx`              | Doctor bio, clinic facilities, vision  |
| `/services`       | `app/services/page.tsx`           | General + major procedures + specialists |
| `/appointment`    | `app/appointment/page.tsx`        | Phone-to-book + timings + map          |
| `/testimonials`   | `app/testimonials/page.tsx`       | Patient quotes                         |
| `/gallery`        | `app/gallery/page.tsx`            | Clinic photos                          |
| `/contact`        | `app/contact/page.tsx`            | Address, phone, email, WhatsApp, map   |

---

## Components

| File                       | Notes                                       |
| -------------------------- | ------------------------------------------- |
| `components/Navbar.tsx`    | Client component, sticky, scroll shadow, mobile menu |
| `components/Footer.tsx`    | Server component, 3-column responsive       |

---

## Design system

Defined in `app/globals.css`:

- **Primary**: `#1e40af` (blue-700)
- **Primary dark**: `#1e3a8a`
- **Primary light**: `#dbeafe`
- **Accent**: `#3b82f6`
- **Text**: `#1e293b` / `#64748b`
- **Background alt**: `#f8fafc`
- **WhatsApp**: `#25d366`

Reusable classes: `.section-padding`, `.container-narrow`, `.card`,
`.btn-primary`, `.btn-outline`, `.btn-white`, `.btn-white-outline`.

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com → "New Project" → import the repo.
3. No env vars required — fully static.
4. Hit Deploy.
5. In your Vercel project's **Domains** tab, add `hidhayadental.com` and follow the DNS instructions to point your GoDaddy domain.

---

## Clinic information (single source of truth)

| Field         | Value                                                         |
| ------------- | ------------------------------------------------------------- |
| Doctor        | Dr. K. Fowzil Hidhaya, BDS                                    |
| Education     | Sri Ramachandra University, Chennai (2016)                    |
| Address       | Plot 4623, TNHB Colony, Villapuram, Madurai-625012, Tamil Nadu|
| Phone         | +91 8754957247 (tel: `+918754957247`)                         |
| Email         | hidhaya@hidhayadental.com                                     |
| WhatsApp      | https://wa.me/918754957247                                    |
| Hours         | Mon–Sat 10:00 AM – 1:30 PM & 6:00 PM – 9:30 PM, Sun closed    |

To update any of these globally, search the codebase for the value.

---

## Accessibility

- Focus-visible: 3px solid accent outline
- ARIA labels on all interactive elements
- Semantic HTML (nav, main, section, article, figure, figcaption, address)
- Single H1 per page
- Alt text on every image

---

## What's intentionally NOT included

No online booking form, backend, database, auth, UI/icon libraries, animations
library, cookie banner, blog, or pricing page. (Per the PRD.)
