# Changelog

All notable changes to this portfolio website are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses [Semantic Versioning](https://semver.org/).

## [1.0.0] — 2026-12-22

### Added
- **5-Chapter Scrollytelling Architecture**:
  - Chapter 01 (**The Hook**): Full-viewport editorial dark hero with CSS hairline grid, availability badge, Lenis smooth-scroll CTA, and direct `Resume (PDF)` link.
  - Chapter 02 (**The Journey**): Scroll-linked emerald **Tracing Beam** across 4 engineering milestones plus **Achievements & Certifications** strip.
  - Chapter 03 (**Case Studies**): Desktop **Sticky Scroll Reveal** framing bespoke coded mockups (*Tri-Agent Flow V2*, *BloodBridge*, *MarketPulseX*) with interactive tab switching, inline mobile previews, and a 2-column grid for *AI-Driven Drug Discovery Platform* and *Automated Accessibility Checker*.
  - Chapter 04 (**Technical Arsenal**): 5-category matrix led by **AI & Agentic Systems** plus a compact **Core CS & Data Analytics** metadata strip (zero percentage bars).
  - Chapter 05 (**The Next Chapter**): One-click email copy with dark **Sonner** toast confirmation, social cards, and validated contact form with Formspree/Web3Forms support and automatic `mailto:` fallback.
- **Centralized Data Layer**: Strongly typed `src/data/portfolio.ts` driving the main site and the print-ready ATS `/resume/` route.
- **Direct Resume PDF Hosting**: Bundled `public/resume.pdf` with native download/new-tab links and a print-ready HTML mirror at `/resume/`.
- **Smooth Navigation Chrome**: Sticky translucent header with 2px emerald scroll progress bar, `requestAnimationFrame`-throttled focal-line chapter indicator, and chapter quick-jump pills.
- **Static Export & CI/CD Deployment**: Configured `output: "export"`, `trailingSlash: true`, `public/.nojekyll`, optional `NEXT_PUBLIC_BASE_PATH` support, and automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`).
- **Repository Documentation**: Added `README.md`, `DEPLOYMENT.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `LICENSE`, `.env.example`, and desktop preview screenshots in `docs/`.
