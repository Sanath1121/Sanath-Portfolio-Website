# Deployment Guide

This portfolio compiles to a pure static bundle (`output: "export"` inside `./out`), so it runs with zero Node.js server requirements on **Vercel**, **GitHub Pages**, **Netlify**, or **Cloudflare Pages**.

---

## Option 1 — Vercel (Recommended for Root Domain)

1. Go to [vercel.com/new](https://vercel.com/new) and import `Sanath1121/Sanath-Portfolio-Website`.
2. Vercel auto-detects **Next.js**. Keep defaults:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `out` (automatically picked up from `output: "export"`)
   - **Environment Variables**: Leave `NEXT_PUBLIC_BASE_PATH` **blank / unset**.
3. Click **Deploy**.
   - Every push to `main` triggers an automatic production deploy.
   - Every pull request receives an isolated preview URL.

---

## Option 2 — GitHub Pages (Automated via GitHub Actions)

A pre-configured workflow is included at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

### One-Time Repository Setup
1. Open **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to the `main` branch (or manually run **Actions → Deploy to GitHub Pages → Run workflow**).

### How Subpath Hosting Works
- The workflow sets `NEXT_PUBLIC_BASE_PATH=/Sanath-Portfolio-Website` during `npm run build`.
- `next.config.ts` applies `basePath` so `_next/static` assets and internal links resolve cleanly under:
  ```text
  https://sanath1121.github.io/Sanath-Portfolio-Website/
  ```
- `public/.nojekyll` is copied into `out/.nojekyll`, preventing GitHub Pages from invoking Jekyll and stripping the `_next/` folder.
- `portfolio.profile.resumeUrl` prefixes `NEXT_PUBLIC_BASE_PATH` automatically so `/resume.pdf` resolves on both Vercel (`/resume.pdf`) and GitHub Pages (`/Sanath-Portfolio-Website/resume.pdf`).

### Using a Custom Domain on GitHub Pages
If you attach a custom domain (e.g., `sanath.dev`) to GitHub Pages:
1. Update **Settings → Pages → Custom domain**.
2. Change `NEXT_PUBLIC_BASE_PATH` in `.github/workflows/deploy.yml` to `""` (empty string) so assets load from `/`.

---

## Optional Post-Deployment Configuration

### Enable Direct Contact Form Submissions
By default, `portfolio.contact.formEndpoint` in [`src/data/portfolio.ts`](./src/data/portfolio.ts) is empty, which activates the validated client-side `mailto:` fallback + Sonner toast.

To deliver form submissions directly without opening a mail client:
1. Create a free endpoint on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).
2. Paste the endpoint URL into `contact.formEndpoint` inside `src/data/portfolio.ts`.
3. Commit and push to `main`.

### Update Resume PDF
Replace `public/resume.pdf` with your latest exported PDF and push to `main`. No code edits are required.

### Swap Coded Project Mockups for Real Screenshots
1. Place images inside `public/projects/` (e.g., `public/projects/bloodbridge.png`).
2. Add `previewImage: "/projects/bloodbridge.png"` to the matching item in `src/data/portfolio.ts` (note: if deploying under a GitHub Pages subpath, prefix with `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/projects/...`).

---

## Local Production Verification

Test either deployment target locally before pushing:

```bash
# Default root / Vercel build
npm run typecheck && npm run lint && npm run build

# GitHub Pages subpath build (Bash)
NEXT_PUBLIC_BASE_PATH=/Sanath-Portfolio-Website npm run build

# GitHub Pages subpath build (Windows PowerShell)
$env:NEXT_PUBLIC_BASE_PATH="/Sanath-Portfolio-Website"; npm.cmd run build
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
```
