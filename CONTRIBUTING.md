# Contributing

Thanks for checking out this portfolio codebase! Feel free to fork it as a starting point for your own scrollytelling developer site or open issues/PRs for improvements.

## Local Workflow

1. Fork and clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make focused edits—all content is centralized in `src/data/portfolio.ts`.
4. Run all static quality checks before committing:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
   *(Use `npm.cmd` on Windows PowerShell if script execution policy blocks `npm.ps1`.)*

## Motion & Accessibility Guidelines

- Animate **GPU-composited properties only** (`opacity`, `transform` / `y` 12–20px, `scaleX`/`scaleY`).
- Keep entrance animations single-shot (`viewport={{ once: true, amount: 0.2 }}`).
- Ensure every interactive motion respects `prefers-reduced-motion`.
- Avoid `overflow-x: hidden` on page-level wrappers (`overflow-x: clip` keeps `position: sticky` working in Chapter 03).

## Pull Requests

- Keep commits small and descriptive (conventional commits preferred: `feat:`, `fix:`, `docs:`, `chore:`).
- Verify there are zero TypeScript warnings, ESLint errors, or horizontal overflow regressions on desktop (`1440×900`) and mobile (`390×844`).
