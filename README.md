# Elite Global Technology | IT Support, Managed Services & Web/App Platform

![Next.js](https://img.shields.io/badge/Next.js-16.3.4-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.8-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13.2.0-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-1.43.0-0D2547?style=for-the-badge)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-7.87.0-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white)
![Lenis](https://img.shields.io/badge/Lenis-1.3.26-0768C7?style=for-the-badge)

A mobile-first, White Light Theme corporate web platform for **Elite Global Technology** (**Elite Global IT Support**, live at `https://eliteglobalit.net`), built with Next.js 16 App Router. It organizes the company's complete IT and digital portfolio into **12 service categories** and **97 nested sub-services**, backed by a single typed catalog (`src/data/servicesCatalog.ts`), dedicated category detail pages, an interactive searchable directory with accessible `<dialog>` modals, transparent pricing tiers, case studies, and guided service booking and contact workflows.

---

## Purpose & Problem Solved

Businesses evaluating an IT and digital infrastructure partner frequently encounter fragmented service menus that obscure concrete deliverables behind generic marketing labels. This platform solves that problem by:

1. **Structuring All Capabilities in One Typed Source of Truth (`src/data/servicesCatalog.ts`)**: Every service category (`01` through `12`) and all `97` nested offerings carry dedicated summaries, detailed overviews, key deliverables, ideal-use profiles, and explicit availability status (`Coming Soon` where applicable).
2. **Delivering Seamless Cross-Device Navigation**: Desktop users browse categories and nested sub-services through a two-column split menu in the header, while mobile users navigate expandable nested accordions, `44px-48px` touch targets, stacked comparison cards, and bottom-friendly modals without horizontal overflow or iOS input zoom.
3. **Connecting Discovery Directly to Booking**: Selecting any category or nested service across the homepage, `/services` directory, or category detail pages deep-links directly into `/book` with category and sub-service parameters pre-selected (or `/contact` to register interest in upcoming `Coming Soon` offerings).

---

## Brand Identity & Design System

The interface is built around a clean **White Light Theme** derived directly from the **ELITE GLOBAL | IT SUPPORT** brand lockup (`public/images/elite-global-brand-logo.png`):

| Role | Color / Asset | Purpose |
| :--- | :--- | :--- |
| Primary Canvas | `#FFFFFF` | Page backgrounds and elevated surfaces |
| Subtle Section Surface | `#F4F7FB` | Alternating sections, footer, and secondary panels |
| Soft Highlight Tint | `#E8F2FC` | Active nav indicators, icon containers, and `Coming Soon` badges |
| Primary Brand Cobalt | `#0768C7` (hover `#0553A1`) | Primary CTAs, active tabs, links, and focus rings |
| Deep Navy Foreground | `#0D2547` | Headings, wordmark contrast, and primary text |
| Neutral Body Text | `#475569` / `#64748B` | High-contrast body copy (`>= 4.5:1` WCAG AA) |
| Brand Logo & Favicons | `public/images/elite-global-brand-logo.png` | Cropped full lockup paired with `src/app/icon.png`, `apple-icon.png`, and `favicon.ico` |

---

## Complete Website Pages & Features

### 1. Unified 12-Category / 97-Service Catalog (`src/data/servicesCatalog.ts`)

| # | Category | Route Slug | Nested Services | Notes |
| :-: | :--- | :--- | :-: | :--- |
| `01` | **Managed IT Support** | `/services/managed-it-services` | 12 | Remote/On-site IT, Desktop, Laptop, Printer, User & Asset Mgmt, Patching, UPS, Rack, Access Control |
| `02` | **Networking** | `/services/network-management` | 9 | Network & Wi-Fi Setup, Structured Cabling, Switch/Router Config, VLAN, Troubleshooting, Upgrade, Firewall |
| `03` | **Server & Storage** | `/services/server-and-storage` | 10 | Server Install, Windows Server, Active Directory, Domain Controller, File/Backup Server, NAS, Storage, Virtualization, Tape Drive & Library |
| `04` | **Cloud Services** | `/services/cloud-services` | 8 | Microsoft 365, Google Workspace, Azure, AWS, Cloud Backup, Email Migration, Cloud Storage, License Purchases & Renewal |
| `05` | **Cybersecurity** | `/services/cybersecurity` | 11 | 7 active core items (Antivirus, Endpoint Protection, Firewall, Email Security, Backup, MFA, Security Assessment) + 4 `Coming Soon` items (`SOC`, `SIEM`, `Penetration Testing`, `Advanced Security Services`) |
| `06` | **IT Infrastructure Projects** | `/services/it-infrastructure-projects` | 9 | New Office Setup, Relocation, Network Setup, Server Room, Wi-Fi Deployment, CCTV, Firewall Deployment, Data Center, AV Solutions |
| `07` | **Hardware Solutions** | `/services/hardware-solutions` | 8 | Laptop, Desktop, Server, Monitor, UPS, Networking Equipment, Storage, Accessories |
| `08` | **IT Equipment Rental** | `/services/it-equipment-rental` | 5 | Laptop, Desktop, Workstation, Server, and Monitor Rentals |
| `09` | **Peripherals and Accessories** | `/services/peripherals-and-accessories` | 9 | SSD/RAM, Monitors, Laptop Battery, Power Adaptors, LCD Screens, Keyboards & Mice, Headsets, Tape Cartridges, Barcode Labels (Category & items flagged `Coming Soon`) |
| `10` | **Printer Solution** | `/services/printer-solution` | 4 | Office & Enterprise Printer Setup, Network & Shared Print, Maintenance & AMC, Toner & Troubleshooting |
| `11` | **Web & App Services** | `/services/web-design-and-development` | 7 | Business Websites, Online Shopping & E-Commerce, Custom Web Applications, Mobile & Progressive Web Apps, Responsive Design, Landing Pages, Website Redesign & Maintenance (also reachable via `/services/web-app-services`) |
| `12` | **Business Consulting** | `/services/business-consulting` | 5 | IT Performance Analysis, Problem Diagnosis, Strategic Development Plans, Infrastructure & Growth Advisory, Process Execution & Optimization |

*(Legacy static support routes `/services/hardware-support`, `/services/software-support`, `/services/remote-support`, and `/services/on-site-support` remain active and themed for backward compatibility.)*

### 2. Website Pages & Core UX Components
- **Homepage (`/`, `src/app/page.tsx`, `src/components/home/HeroSlider.tsx`)**: Bright White Light Theme featuring a responsive 5-slide auto-rotating `HeroSlider` (5s autoplay with hover, `focus-within`, reduced-motion, and accessible manual pause, touch swipe, keyboard arrows, and polite live region), fixed primary CTA bar and `98.79% SLA` stats bar directly beneath, interactive 12-category `ServicesTabs` (desktop two-pane explorer + mobile accordion displaying nested sub-services), "Why Choose Us" value breakdown, Multi-Cloud overview, Comparison section (desktop table + `sm:hidden` mobile cards), Standards & Certifications, configurable Client Testimonials (`SHOW_TESTIMONIALS = false` gate), and Business Tiers (`Small Businesses`, `Mid-size Companies`, `Enterprises`).
- **Services Directory (`/services`, `src/components/services/ServicesDirectoryClient.tsx`)**: Live keyword search (`16px` mobile input to prevent iOS zoom), wrapped 12-category filter bar (collapsible on mobile, `md:sticky` on desktop), `Coming Soon` badges, and equal-height service cards opening `ServiceDetailDialog`.
- **Native Service Detail Modal (`src/components/services/ServiceDetailDialog.tsx`)**: Semantic `<dialog>` opened via `showModal()`, `closedby="any"` light-dismiss with pointer fallback for Safari/older browsers, `overscroll-behavior: contain` backdrop styling, sticky modal header/footer, `Previous`/`Next` sub-service cycling, key deliverables, ideal-for tags, and pre-filled booking links.
- **Category Detail Pages (`/services/[slug]` & static category routes)**: Powered by `ServicePageTemplate.tsx` (`src/data/services.ts` + `servicesCatalog.ts`), plus the custom dual-spotlight `WebDesignDevelopmentClient.tsx` for websites, online shopping/e-commerce, and custom web/mobile applications.
- **About Us (`/about`, `src/app/about/page.tsx`)**: Company philosophy, `InteractiveServices.tsx` (`lg:sticky` desktop explorer), tap-and-hover `SupportModelCards.tsx` (Remote + On-Site support), and 5-step delivery methodology.
- **Pricing (`/pricing`, `src/app/pricing/page.tsx`)**: Tiered support plans (`Essential Support`, `Business Support`, `Managed IT`), responsive `PricingComparison` (mobile cards + desktop table), `CustomSolutions` capability matrix, `HowPricingWorks`, and `PricingFAQ`.
- **Case Studies (`/case-studies`, `src/app/case-studies/page.tsx`)**: 8 real-world IT scenario breakdowns with desktop tab switcher, mobile accordions, 5-step approach, and key operational outcomes.
- **Book a Service (`/book`, `src/app/book/page.tsx`)**: 12-category `ServiceSelection` overview + `"Talk to Expert"` option paired with `ServiceRequestForm` (React Hook Form validation, accessible `CustomSelect` comboboxes for category + dynamic nested sub-service selection with `?category=not-sure` query normalization, `"Talk to Expert"` support preference, `<select>` of 6 non-overlapping 4-hour IST time slots with `"Times are in Indian Standard Time (IST)"` helper, local `minDateStr` no-back-date Preferred Date validation, `16px` mobile-safe controls, and client-side confirmation state) and updated `BookFAQ`.
- **Contact Us (`/contact`, `src/app/contact/page.tsx`)**: Contact form with 12-category service selector, direct contact channels, `WhyContactUs`, `WhatHappensNext`, and expandable `FAQSection`.
- **Global Navigation & Footer (`Header.tsx`, `Footer.tsx`)**: Flat white fixed header with `aria-current="page"`, desktop two-column Nested Services menu, mobile nested accordions, and a 4-column enterprise light footer featuring an enlarged `h-16 sm:h-20` brand lockup (`Brand + Consultation CTA`, `Services`, `Company`, `Contact & Support`) preserving `Developed by Atul Sah`.

---

## Data Flow Diagrams (DFD)

### Level 0: Context Diagram

```mermaid
flowchart LR
    Visitor["Business Visitor / IT Buyer"]
    Admin["Sales & Engineering Team"]
    Platform["Elite Global IT Services Web Platform (Next.js App Router)"]
    CatalogStore["Typed Service Catalog & Media Assets"]
    HealthMonitor["Uptime / Hostinger Health Monitor"]

    Visitor -->|"Browse categories, search services, inspect dialogs, submit forms"| Platform
    Platform -->|"Service pages, deliverables, pricing, confirmation UI"| Visitor
    CatalogStore -->|"12 categories, 97 sub-services, brand media"| Platform
    Platform -->|"Structured service & contact inquiry details (client UI)"| Admin
    HealthMonitor -->|"GET /api/health"| Platform
    Platform -->|"200 JSON { status: ok }"| HealthMonitor
```

### Level 1: Major Processes, Data Stores & External Entities

```mermaid
flowchart TD
    User["Business Visitor"]
    Ops["IT Operations / Sales Desk"]

    P1["1.0 Navigation & Homepage Showcase (Header, ServicesTabs)"]
    P2["2.0 Directory Search, Filtering & Dialog Inspection (/services)"]
    P3["3.0 Category Detail Rendering (/services/slug & ServicePageTemplate)"]
    P4["4.0 Pricing, About & Case Studies Pages"]
    P5["5.0 Booking & Contact Request UI (/book, /contact)"]

    D1[("D1: src/data/servicesCatalog.ts (12 categories, 97 items)")]
    D2[("D2: src/data/services.ts")]
    D3[("D3: public/ Brand & Media Assets (44 files, 8.18 MiB)")]

    User -->|"Search, filter, or select category"| P1
    User -->|"Filter & open ServiceDetailDialog"| P2
    User -->|"Visit service detail URL"| P3
    User -->|"Inspect plans, models & case studies"| P4
    User -->|"Select service & submit inquiry"| P5

    D1 -->|"Categories, sub-services, Coming Soon flags"| P1
    D1 -->|"Full catalog & deliverables"| P2
    D1 -->|"Matching nested sub-services"| P3
    D1 -->|"Category & sub-service options"| P5
    D2 -->|"Hero, overview, benefits, FAQ copy"| P3
    D3 -->|"Logo, icons, posters, videos"| P1
    D3 -->|"Overview & service visuals"| P3

    P1 -->|"Deep-link to /services/slug"| P3
    P2 -->|"Pre-filled ?category & ?service params"| P5
    P3 -->|"Pre-filled ?category & ?service params"| P5
    P5 -->|"Formatted inquiry payload (client-side UI)"| Ops
```

### Level 2: Decomposition of Nested Services Discovery, Dialog & Booking Flow (Processes 2.0, 3.0 & 5.0)

```mermaid
flowchart TD
    Start["Visitor opens /services or /services/slug"]
    Search["2.1 Match keyword query & category filter tab"]
    Lookup["3.1 Lookup getServiceCategoryBySlug(slug)"]
    OpenModal["2.2 Click card -> open ServiceDetailDialog (showModal)"]
    Cycle["2.3 Inspect deliverables, Ideal For, or cycle Previous/Next"]
    BadgeCheck{"3.2 Check comingSoon flag"}
    QueryParams["Pass ?category=slug&service=subSlug to /book"]
    ContactRoute["Route to /contact to register interest"]
    CatSelect["5.1 Initialize ServiceSelection & ServiceRequestForm"]
    SubSelect["5.2 Populate nested sub-service CustomSelect"]
    Validate["5.3 Validate form fields, 6 IST slots & local minDateStr"]
    ConfirmUI["5.4 Display client-side confirmation UI"]

    Start --> Search
    Start --> Lookup
    Search --> OpenModal
    Lookup --> OpenModal
    OpenModal --> Cycle
    Cycle --> BadgeCheck
    BadgeCheck -->|"Available"| QueryParams
    BadgeCheck -->|"Coming Soon"| ContactRoute
    QueryParams --> CatSelect
    CatSelect --> SubSelect
    SubSelect --> Validate
    Validate --> ConfirmUI
```

---

## Architecture & Directory Structure

```text
src/ (60 files)
├── app/
│   ├── globals.css                     # Light theme CSS tokens, 16px mobile base, dialog backdrop rules, forced-colors
│   ├── layout.tsx                      # Root HTML layout, Inter font, SITE_URL metadataBase, OG tags, favicons
│   ├── page.tsx                        # Homepage with HeroSlider, 98.79% SLA stats, ServicesTabs, SHOW_TESTIMONIALS toggle & mobile cards
│   ├── robots.ts                       # Dynamic robots.txt pointing to SITE_URL/sitemap.xml
│   ├── sitemap.ts                      # Dynamic XML sitemap for all routes & 12 categories
│   ├── icon.png / apple-icon.png / favicon.ico
│   ├── api/health/route.ts             # Production health check endpoint (GET -> 200 ok)
│   ├── about/page.tsx                  # Company overview & support models
│   ├── book/page.tsx                   # Service selection ("Talk to Expert") & booking request page
│   ├── case-studies/page.tsx           # Client case studies & delivery methodology
│   ├── contact/page.tsx                # Contact form & service FAQ
│   ├── pricing/page.tsx                # Flexible pricing tiers & comparison
│   └── services/
│       ├── page.tsx                    # Full 12-category filterable services directory
│       ├── [slug]/page.tsx             # Dynamic SSG route for the 7 new Sheet 2 categories
│       ├── cloud-services/page.tsx
│       ├── cybersecurity/page.tsx
│       ├── hardware-support/page.tsx
│       ├── managed-it-services/page.tsx
│       ├── network-management/page.tsx
│       ├── on-site-support/page.tsx
│       ├── remote-support/page.tsx
│       ├── software-support/page.tsx
│       ├── web-app-services/page.tsx   # Redirects cleanly to /services/web-design-and-development
│       └── web-design-and-development/page.tsx
├── components/
│   ├── SmoothScroll.tsx                # Lenis smooth scrolling wrapper
│   ├── about/                          # InteractiveServices, SupportModelCards (with sharp-optimized coding-screen WebP visuals)
│   ├── book/                           # BookHero, ServiceSelection, ServiceRequestForm, SupportOptions, WhyBookWithUs, BookFAQ, BookCTA
│   ├── contact/                        # FAQSection, WhyContactUs, WhatHappensNext
│   ├── home/                           # HeroSlider (5-slide accessible autoplay carousel)
│   ├── layout/                         # Header, Footer (h-16 sm:h-20 brand lockup), CTASection, ServicePageTemplate
│   ├── pricing/                        # PricingHero, PricingPlans, PricingComparison, WhyFlexiblePricing, CustomSolutions, HowPricingWorks, PricingFAQ, PricingCTA
│   ├── services/                       # ServicesDirectoryClient, ServiceDetailDialog, WebDesignDevelopmentClient
│   └── ui/                             # Button
├── lib/
│   ├── siteConfig.ts                   # Canonical SITE_URL from NEXT_PUBLIC_SITE_URL (fallback: https://eliteglobalit.net)
│   └── utils.ts                        # Tailwind class merge helper (cn)
└── data/
    ├── servicesCatalog.ts              # Canonical 12-category, 97-item nested catalog
    └── services.ts                     # Detailed ServiceData copy per slug
```

### Security & Caching Headers (`next.config.ts`)

`next.config.ts` enables `poweredByHeader: false`, `compress: true`, AVIF/WebP image optimization, and applies HTTP response headers across `/:path*`:
- `X-Frame-Options: SAMEORIGIN`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Cross-Origin-Opener-Policy: same-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Static media paths (`/videos/:all*`, `/images/:all*`, `/posters/:all*`, and image/video extensions) are served with `Cache-Control: public, max-age=31536000, immutable`.

---

## Prerequisites & Local Setup

### Prerequisites
- **Node.js**: `>= 20.0.0` (enforced via `engines.node` in `package.json`)
- **npm**: Bundled with Node.js

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Start

```bash
npm run build
npm run start
```

*Note: `npm run build` executes `next build --webpack` so production builds run cleanly in-process inside containerized environments such as Hostinger without Turbopack child-process spawn errors.*

### Linting

```bash
npm run lint
```

### Environment Variables

Copy `.env.example` to `.env.local` (or configure in Hostinger hPanel / VPS environment):

- `NEXT_PUBLIC_SITE_URL`: Canonical public site URL used by `metadataBase`, `sitemap.xml`, `robots.txt`, and OpenGraph metadata (defaults to `https://eliteglobalit.net`).

No database credentials or API secrets are required.

---

## Current Scope & Pending Integrations

- **Placeholder Contact & Pricing Strings**: Placeholder contact endpoints (`sales@hyphenet.net`, `support@yourcompany.com`, `+91 XXXXX XXXXX`) and placeholder pricing values (`₹X / month`) are intentionally preserved until finalized business details are provided.
- **Form Submission Backend**: `/contact` and `/book` currently operate as client-side interactive forms without a live backend API or database persistence layer yet.
- **Coming Soon Offerings**: Category 09 (`Peripherals and Accessories`) and 4 advanced Cybersecurity items (`SOC`, `SIEM`, `Penetration Testing`, `Advanced Security Services`) are intentionally flagged `comingSoon: true` across the UI.

---

## Deployment (Hostinger Node.js Web App / VPS)

This repository is configured and packaged for **Hostinger Node.js Web App Hosting** (hPanel) and **Hostinger VPS** (PM2 / systemd):

1. **Node Version**: Ensure Node.js `>= 20.0.0` (`engines.node` is set in `package.json`).
2. **Environment Variable**: Set `NEXT_PUBLIC_SITE_URL=https://eliteglobalit.net` (or your target domain) in Hostinger environment settings.
3. **Upload / Build / Start**:
   - Upload `eliteglobal-hostinger-deploy.zip` (clean production package excluding `node_modules/`, `.next/`, `.git/`, temporary raw asset folders, `*.zip`, and local `.xlsx` source data) OR connect your Git repository.
   - Install & Build: `npm install && npm run build` (runs `next build --webpack`).
   - Start Server: `npm run start` (Next.js automatically binds to `process.env.PORT || 3000`).
4. **Health Check**: Verify live deployment at `GET /api/health` (`{"status":"ok","service":"elite-global-web"}`).

---

Developed by [Atul Sah](https://atulsah.in)
