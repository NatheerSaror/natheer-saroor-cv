# Natheer Saroor — Data-Driven CV & Portfolio (AR / EN)

Bilingual (Arabic RTL & English LTR), data-driven personal CV and portfolio website built with **React 19**, **TypeScript**, **Vite 6**, and **Tailwind CSS v4**.

## Key Features
- **100% Data-Driven (`src/data/*.json`)**: Edit experience, projects, skills, services, certifications, or platform links in seconds — directly on GitHub or locally.
- **Zero-Defect Visibility**: All sections render immediately at `opacity: 1` (fixing the hidden scroll-reveal defect from the previous site).
- **Interactive Portfolio**: 9 documented projects & showcases with category filters, multi-board gallery modals, problem/solution/impact breakdown, and tech stacks.
- **Bilingual AR/EN + 3 High-Contrast Themes**: Instant RTL/LTR toggle and `Warm`, `Dark`, and `Light` themes persisted in `localStorage`.
- **Print-Ready A4 CV & PDF Download**: Built-in `@media print` A4 formatting plus direct downloadable resume PDF.
- **Automated Quality Gate**: `npm run validate` checks JSON integrity, local-path leakage, and verifies every referenced image and PDF exists.
- **CI/CD Ready for Free Hosting**: Preconfigured GitHub Actions workflow (`.github/workflows/deploy.yml`) for **GitHub Pages**, with relative `base: './'` compatible with **Cloudflare Pages**, **Vercel**, and **Netlify**.

## Commands
```bash
npm install
npm run dev       # Local development server
npm run validate  # Verify JSON data and public assets
npm run build     # Type-check and build production bundle in dist/
npm run preview   # Preview production build locally
```

See [HOW_TO_UPDATE.md](./HOW_TO_UPDATE.md) for the Arabic step-by-step update & deployment guide.
