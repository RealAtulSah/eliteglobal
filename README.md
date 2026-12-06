# Elite Global Technology | IT Support & Managed Services Platform

![Next.js](https://img.shields.io/badge/Next.js-16.3.4-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.8-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13.2.0-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-1.43.0-0D2547?style=for-the-badge)

A modern, White Light Theme web platform for **Elite Global Technology** (`Elite Global IT Support`), presenting a unified 12-category, 95-service IT catalog, dedicated category detail pages, an interactive services directory, transparent service pricing views, case studies, and guided service booking and contact workflows.

---

## Purpose & Problem Solved

Businesses evaluating an IT partner often struggle with fragmented service lists that hide operational scope behind vague labels. This platform organizes Elite Global Technology's complete portfolio into **12 structured service categories** and **95 nested offerings** backed by a single typed catalog (`src/data/servicesCatalog.ts`), so prospective clients can search capabilities, inspect deliverables, see upcoming offerings clearly marked **Coming Soon**, and pre-fill a service booking or consultation request directly from any category or nested service.

---

## Key Features

- **Unified 12-Category Services Catalog (`src/data/servicesCatalog.ts`)**:
  - `01` **Managed IT Support** (`/services/managed-it-services`, 12 nested services)
  - `02` **Networking** (`/services/network-management`, 9 nested services)
  - `03` **Server & Storage** (`/services/server-and-storage`, 10 nested services)
  - `04` **Cloud Services** (`/services/cloud-services`, 8 nested services)
  - `05` **Cybersecurity** (`/services/cybersecurity`, 7 core services + 4 `Coming Soon` advanced offerings: SOC, SIEM, Penetration Testing, Advanced Security Services)
  - `06` **IT Infrastructure Projects** (`/services/it-infrastructure-projects`, 9 nested services)
  - `07` **Hardware Solutions** (`/services/hardware-solutions`, 8 nested services)
  - `08` **IT Equipment Rental** (`/services/it-equipment-rental`, 5 nested services)
  - `09` **Peripherals and Accessories** (`/services/peripherals-and-accessories`, marked `Coming Soon` across the category and all 9 nested items)
  - `10` **Printer Solution** (`/services/printer-solution`, 4 nested services)
  - `11` **Website** (`/services/web-design-and-development`, 5 nested services with dedicated **Online Shopping & E-Commerce** spotlight)
  - `12` **Business Consulting** (`/services/business-consulting`, 5 advisory and execution offerings)
- **Filterable Services Directory (`/services`)**: Live keyword search, category filter tabs, Coming Soon badges, and semantic `<details>` / `<summary>` disclosures for inspecting deliverables and ideal-use profiles.
- **Static & Dynamic Category Detail Pages (`/services/[slug]`)**: Combines rich section copy (`src/data/services.ts`) with dynamically loaded nested services via `ServicePageTemplate.tsx` and `generateStaticParams` for the 7 dynamic category slugs.
- **White Light Theme Brand System**: High-contrast palette (`#FFFFFF`, `#F4F7FB`, `#E8F2FC`, `#0D2547` navy, `#0768C7` / `#0553A1` cobalt blue) paired with custom cropped brand lockup (`public/images/elite-global-brand-logo.png`) and multi-size favicons (`src/app/icon.png`, `apple-icon.png`, `favicon.ico`).
- **Interactive Booking & Contact Selection**: Keyboard-accessible dropdowns and nested sub-service pickers in `/book` and `/contact` driven directly by `servicesCatalog`.

---

## Data Flow Diagrams (DFD)

### Level 0: Context Diagram

```mermaid
flowchart LR
    Visitor["Business Visitor / IT Buyer"]
    Admin["Sales & Engineering Team"]
    Platform["Elite Global IT Services Web Platform (Next.js App Router)"]
    CatalogStore["Typed Service Catalog & Media Assets"]

    Visitor -->|"Browse categories, search services, select booking options"| Platform
    Platform -->|"Service pages, deliverables, pricing, confirmation UI"| Visitor
    CatalogStore -->|"12 categories, 95 sub-services, brand media"| Platform
    Platform -->|"Structured service & contact inquiry details"| Admin
```

### Level 1: Major Processes, Data Stores & External Entities

```mermaid
flowchart TD
    User["Business Visitor"]
    Ops["IT Operations / Sales Desk"]

    P1["1.0 Navigation & Homepage Showcase (Header, ServicesTabs)"]
    P2["2.0 Directory Search & Filtering (/services)"]
    P3["3.0 Category Detail Rendering (/services/slug & ServicePageTemplate)"]
    P4["4.0 Pricing, About & Case Studies Pages"]
    P5["5.0 Booking & Contact Request UI (/book, /contact)"]

    D1[("D1: src/data/servicesCatalog.ts")]
    D2[("D2: src/data/services.ts")]
    D3[("D3: public/ Brand & Media Assets")]

    User -->|"Search, filter, or click category"| P1
    User -->|"Filter & expand disclosures"| P2
    User -->|"Visit service detail URL"| P3
    User -->|"Inspect plans & proof"| P4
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

### Level 2: Decomposition of Nested Services Discovery & Booking Flow (Processes 2.0, 3.0 & 5.0)

```mermaid
flowchart TD
    Start["Visitor opens /services or /services/slug"]
    Search["2.1 Match search query & category tab"]
    Lookup["3.1 Lookup getServiceCategoryBySlug(slug)"]
    BadgeCheck{"3.2 Check comingSoon flag"}
    ActiveCard["Render deliverable disclosure & Book CTA"]
    SoonCard["Render Coming Soon badge & Register Interest CTA"]
    QueryParams["Pass ?category=slug&service=subSlug to /book"]
    CatSelect["5.1 Initialize ServiceSelection & ServiceRequestForm"]
    SubSelect["5.2 Populate nested sub-service CustomSelect"]
    Validate["5.3 Validate form fields via React Hook Form"]
    ConfirmUI["5.4 Display client-side booking confirmation state"]

    Start --> Search
    Start --> Lookup
    Search --> BadgeCheck
    Lookup --> BadgeCheck
    BadgeCheck -->|"Available"| ActiveCard
    BadgeCheck -->|"Paused / Later"| SoonCard
    ActiveCard --> QueryParams
    SoonCard -->|"/contact"| ConfirmUI
    QueryParams --> CatSelect
    CatSelect --> SubSelect
    SubSelect --> Validate
    Validate --> ConfirmUI
```

---

## Architecture & Routes

### Directory Structure

```text
src/
├── app/
│   ├── globals.css                     # Light theme CSS tokens, animations, forced-colors rules
│   ├── layout.tsx                      # Root HTML layout, Inter font, metadata, favicons
│   ├── page.tsx                        # Homepage with 12-category ServicesTabs showcase
│   ├── robots.ts                       # Robots policy pointing to sitemap.xml
│   ├── sitemap.ts                      # Dynamic XML sitemap for all routes & 12 categories
│   ├── about/page.tsx                  # Company overview & support models
│   ├── book/page.tsx                   # Service selection & booking request page
│   ├── case-studies/page.tsx           # Client case studies & delivery methodology
│   ├── contact/page.tsx                # Contact form & service FAQ
│   ├── pricing/page.tsx                # Flexible pricing tiers & comparison
│   └── services/
│       ├── page.tsx                    # Full 12-category filterable services directory
│       ├── [slug]/page.tsx             # Dynamic SSG route for 7 new Sheet 2 categories
│       ├── cloud-services/page.tsx
│       ├── cybersecurity/page.tsx
│       ├── hardware-support/page.tsx
│       ├── managed-it-services/page.tsx
│       ├── network-management/page.tsx
│       ├── on-site-support/page.tsx
│       ├── remote-support/page.tsx
│       ├── software-support/page.tsx
│       ├── web-app-services/page.tsx   # Redirects cleanly to Web & App Services
│       └── web-design-and-development/page.tsx
│   └── api/health/route.ts             # Production health check endpoint (GET -> 200 ok)
├── components/
│   ├── about/                          # InteractiveServices, SupportModelCards
│   ├── book/                           # BookHero, ServiceSelection, ServiceRequestForm, FAQ
│   ├── contact/                        # FAQSection, WhyContactUs, WhatHappensNext
│   ├── layout/                         # Header, Footer, CTASection, ServicePageTemplate
│   ├── pricing/                        # PricingHero, PricingPlans, PricingComparison, FAQ
│   ├── services/                       # ServicesDirectoryClient, ServiceDetailDialog, WebDesignDevelopmentClient
│   └── ui/                             # Button, Input
├── lib/
│   └── siteConfig.ts                   # Canonical SITE_URL from NEXT_PUBLIC_SITE_URL
└── data/
    ├── servicesCatalog.ts              # Canonical 12-category, 97-item nested catalog
    └── services.ts                     # Detailed ServiceData copy per slug
```

### Security & Caching Headers (`next.config.ts`)

`next.config.ts` applies HTTP response headers across all routes (`/:path*`):
- `X-Frame-Options: SAMEORIGIN`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Cross-Origin-Opener-Policy: same-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Static media paths (`/videos/:all*`, `/images/:all*`, `/posters/:all*`, and image/video extensions) are served with `Cache-Control: public, max-age=31536000, immutable`.

---

## Prerequisites & Local Setup

### Prerequisites
- **Node.js**: 20.x or newer recommended (`@types/node: ^20` in `package.json`)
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

### Linting

```bash
npm run lint
```

### Environment Variables

Copy `.env.example` to `.env.local` (or set in Hostinger hPanel / VPS environment):

- `NEXT_PUBLIC_SITE_URL`: Canonical public site URL used by `metadataBase`, `sitemap.xml`, and `robots.txt` (for example `https://yourdomain.com`).

No database credentials or API secrets are required.

---

## Current Scope & Pending Integrations

- **Placeholder Contact & Pricing Strings**: Placeholder contact endpoints (`sales@hyphenet.net`, `support@yourcompany.com`, `+91 XXXXX XXXXX`) and placeholder pricing values (`₹X / month`) are intentionally preserved until finalized business details are provided.
- **Form Submission Backend**: `/contact` and `/book` currently operate as client-side interactive forms without a live backend API or database persistence layer yet.
- **Coming Soon Offerings**: Category 09 (`Peripherals and Accessories`) and 4 advanced Cybersecurity items (`SOC`, `SIEM`, `Penetration Testing`, `Advanced Security Services`) are intentionally flagged `comingSoon: true` across the UI.

---

## Deployment (Hostinger Node.js Web App / VPS)

This repository is production-ready for **Hostinger Node.js Web App Hosting** (hPanel) and **Hostinger VPS** (PM2 / systemd):

1. **Node Version**: Ensure Node.js `>= 20.0.0` (`engines.node` is set in `package.json`).
2. **Environment Variable**: Set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in Hostinger environment settings.
3. **Build & Start Commands**:
   - Install & Build: `npm install && npm run build`
   - Start Server: `npm run start` (Next.js automatically binds to `process.env.PORT || 3000`).
4. **Health Check**: Verify deployment at `GET /api/health` (`{"status":"ok"}`).

---

Developed by [Atul Sah](https://atulsah.in)
