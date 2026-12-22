<div align="center">

# Vemula Sanath Chandra — Scrollytelling Portfolio

**A minimalist editorial dark-mode portfolio built to present software & AI engineering work as a cohesive 5-chapter narrative.**

[![Next.js](https://img.shields.io/badge/Next.js-16-0A0A0A?style=flat-square&logo=next.js&logoColor=F5F5F5)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-0A0A0A?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0A0A0A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-15-0A0A0A?style=flat-square&logo=framer&logoColor=10B981)](https://www.framer.com/motion/)
[![Static Export](https://img.shields.io/badge/Output-Static_Export-10B981?style=flat-square)](./DEPLOYMENT.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-242424?style=flat-square)](./LICENSE)

[Live Preview (GitHub Pages)](https://sanath1121.github.io/Sanath-Portfolio-Website) · [Resume PDF](./public/resume.pdf) · [Deployment Guide](./DEPLOYMENT.md) · [Deploy to Vercel](https://vercel.com/new/clone?repository-url=https://github.com/Sanath1121/Sanath-Portfolio-Website)

</div>

---

## Preview

![Hero Section — Chapter 01](docs/preview-hero.png)

<details>
<summary><strong>View Chapter 03 — Sticky Scroll Reveal Case Studies</strong></summary>

![Featured Engineering Case Studies — Chapter 03](docs/preview-projects.png)

</details>

---

## 5-Chapter Scrollytelling Structure

Rather than disconnected card grids, the portfolio unfolds chronologically with a sticky emerald scroll progress bar and live chapter indicator (`CH 01 / 05` → `CH 05 / 05`):

| Chapter | Title | Key Experience & Components |
| :-----: | :---- | :-------------------------- |
| **`01`** | **The Hook** | Full-viewport hero with pure-CSS hairline grid, availability pill, `Explore My Story` smooth-scroll CTA (Lenis), and direct `Resume (PDF)` link |
| **`02`** | **The Journey** | Scroll-linked emerald **Tracing Beam** illuminating 4 milestones (CS Foundations → Distributed Builds → BIC Leadership → IISPPR Multi-Agent AI) plus **Achievements & Certifications** |
| **`03`** | **Case Studies** | Desktop **Sticky Scroll Reveal** pinning bespoke coded UI/architecture mockups (*Tri-Agent Flow V2*, *BloodBridge*, *MarketPulseX*) alongside narrative problem/architecture/impact blocks, inline mobile mockups, and a 2-column grid for *AI-Driven Drug Discovery Platform* & *Automated Accessibility Checker* |
| **`04`** | **Technical Arsenal** | Clean 5-category matrix led by **AI & Agentic Systems**, zero arbitrary percentage bars, plus a compact **Core CS & Data Analytics** metadata strip |
| **`05`** | **The Next Chapter** | One-click email copy with dark **Sonner** toast confirmation, GitHub/LinkedIn/Resume cards, validated static-friendly contact form (`Formspree`/`Web3Forms` or automatic `mailto:` fallback), and minimal footer |

An additional print-ready ATS view is available at [`/resume/`](./src/app/resume/page.tsx) with a one-click **Download PDF** button pointing to `public/resume.pdf`.

---

## Design & Performance Engineering

- **Editorial Dark Tokens**: `#0A0A0A` canvas, `#141414` elevated surfaces, `#F5F5F5` primary copy, `#A3A3A3` muted copy, and single **Emerald `#10B981`** accent mapped cleanly via Tailwind v4 `@theme inline`.
- **Typography**: `Geist Sans` for headings and prose paired with `Geist Mono` for chapter markers, timestamps, telemetry mockups, and tech tags.
- **Strict GPU Motion Rules**: Animates only `opacity` and `transform` (`y: 12–20px`, `scaleX`/`scaleY`), uses `viewport={{ once: true, amount: 0.2 }}` to avoid scroll-up flicker, avoids heavy WebGL/Three.js/canvas particle loops, and respects `prefers-reduced-motion` automatically.
- **Sticky Safety**: Uses `overflow-x: clip` rather than `overflow-x: hidden` on root layout containers so `position: sticky` in Chapter 03 remains rock-solid across browsers.
- **Zero-Server Static Export**: Built with `output: "export"` and `trailingSlash: true` for instant edge/CDN hosting on **Vercel** or **GitHub Pages**.

---

## Tech Stack

| Layer | Technology |
| :---- | :--------- |
| **Framework** | Next.js 16 (App Router, Turbopack, Static Export) |
| **Language** | TypeScript 5 (strict mode) |
| **Styling** | Tailwind CSS v4 + CSS custom properties |
| **Motion** | Framer Motion (`useScroll`, `useSpring`, `useTransform`, `whileInView`, `AnimatePresence`) |
| **Smooth Scroll** | Lenis (auto-disabled under `prefers-reduced-motion`) |
| **Icons & Toasts** | Lucide React + custom inline brand SVGs + Sonner |
| **CI/CD** | GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`) |

---

## Project Structure

```text
sanath-portfolio/
├── .github/workflows/
│   └── deploy.yml              # Automated GitHub Pages build & deploy pipeline
├── docs/
│   ├── preview-hero.png        # README desktop hero screenshot
│   └── preview-projects.png    # README desktop case-study screenshot
├── public/
│   ├── .nojekyll               # Prevents Jekyll from ignoring _next/ on GitHub Pages
│   └── resume.pdf              # Direct static resume PDF served at /resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css         # Theme tokens, grid overlay & @media print rules
│   │   ├── layout.tsx          # Geist fonts, SEO metadata, Lenis & Sonner Toaster
│   │   ├── page.tsx            # 5-chapter single-page narrative entry
│   │   └── resume/page.tsx     # ATS-friendly print-ready HTML resume route
│   ├── components/
│   │   ├── icons/              # BrandIcons.tsx (GitHub, LinkedIn inline SVGs)
│   │   ├── layout/             # TopNavProgress.tsx (progress bar & scroll-spy indicator)
│   │   ├── motion/             # FadeInChapter.tsx & TracingBeam.tsx
│   │   ├── providers/          # SmoothScrollProvider.tsx (Lenis + MotionConfig)
│   │   └── sections/           # Chapters 01–05 + ProjectMockups.tsx
│   └── data/
│       └── portfolio.ts        # Single source of truth for all content & links
├── .env.example                # Optional NEXT_PUBLIC_BASE_PATH documentation
├── next.config.ts              # Static export & optional basePath configuration
├── DEPLOYMENT.md               # Vercel & GitHub Pages deployment runbook
├── CONTRIBUTING.md             # Contribution & local check guidelines
├── CHANGELOG.md                # Release history
└── LICENSE                     # MIT License
```

---

## Getting Started

### Prerequisites
- Node.js `20+` (CI uses Node `22`)
- `npm`

### Run Locally

```bash
# Clone the repository
git clone https://github.com/Sanath1121/Sanath-Portfolio-Website.git
cd Sanath-Portfolio-Website

# Install dependencies
npm install

# Start the development server
npm run dev
```

*(On Windows PowerShell where script execution policies restrict `npm.ps1`, use `npm.cmd` and `npx.cmd`.)*

### Verification Commands

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # ESLint
npm run build       # Static export emitted to ./out
```

---

## Easy Customization

All portfolio content lives inside a single typed file: **[`src/data/portfolio.ts`](./src/data/portfolio.ts)**.

- **Text, timeline, projects, skills, and links**: Edit the exported `portfolio` object.
- **Swap coded mockups for real screenshots**: Place images in `public/projects/` and set `previewImage: "/projects/your-image.png"` on any case study.
- **Replace the resume PDF**: Overwrite `public/resume.pdf` (no code changes needed).
- **Direct contact form delivery**: Set `contact.formEndpoint` in `src/data/portfolio.ts` to your Formspree or Web3Forms endpoint. Leaving it empty uses the built-in validated `mailto:` fallback with a Sonner toast.

---

## Deployment

This repository supports **both** root-domain deployment (**Vercel**) and subpath static deployment (**GitHub Pages**) with zero code edits. See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for full step-by-step instructions.

---

## Author & License

Built by **Vemula Sanath Chandra** — B.Tech CSE, Anurag University (`'27`).

- **GitHub**: [@Sanath1121](https://github.com/Sanath1121)
- **LinkedIn**: [sanath-chandra-vemula](https://www.linkedin.com/in/sanath-chandra-vemula-b9366b317)
- **Email**: [sanathchandra2005@gmail.com](mailto:sanathchandra2005@gmail.com)

Released under the [MIT License](./LICENSE).
