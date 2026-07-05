# Offshorite React Website

Responsive React website for Offshorite, a Regina, Canada based offshore IT team focused on legacy platform modernization, CMS migrations, mobile applications, cloud-ready delivery, QA, DevOps, and practical automation.

The site is structured around SEO, Generative Engine Optimization (GEO), accessibility, multilingual content, privacy-aware analytics, and JSON-backed maintainability.

## Tech Stack

- React
- Vite
- React Router
- Plain CSS with responsive layouts and scroll animations

## Getting Started

```bash
pnpm install
pnpm dev
```

The development server runs at `http://127.0.0.1:5173/`.

## Production Build

```bash
pnpm build
pnpm preview
```

`pnpm build` regenerates crawler assets, regenerates the sitemap, runs automated compliance checks, and then creates the production Vite build.

## Configuration

Create a local `.env` file or set the same variable in Netlify:

```bash
VITE_GA_MEASUREMENT_ID=your-google-analytics-measurement-id
```

Google Analytics is loaded only when this value is present and the visitor accepts optional analytics cookies.

## Project Structure

```text
src/
  assets/        Optimized website images and logo
  components/    Shared layout, common UI, home, and service components
  context/       Language context
  data/          JSON-backed content, blog posts, services, testimonials, projects, and SEO defaults
  hooks/         SEO and scroll behavior hooks
  pages/         Route-level page components
```

## Notes

- Static business content and translations are JSON-backed under `src/data/`.
- Site-level metadata, canonical domain, structured-data source values, and crawlable fallback homepage content are managed in `src/data/siteMeta.json`.
- `public/robots.txt` and `public/llms.txt` are generated from `src/data/siteMeta.json`.
- Blog posts and categories are managed in `src/data/blog.json`.
- `src/data/content.js` is a loader/adaptor for JSON data and route catalogs.
- SEO defaults are updated per route with `useSeo`.
- SEO, GEO, accessibility, privacy, and data-structure expectations are documented in `COMPLIANCE.md`.
- Run `pnpm compliance` for a fast CI-style check without building.
- Static Open Graph and favicon assets live in `public/`.
- `public/llms.txt`, `robots.txt`, and `sitemap.xml` are included for search and AI crawler discovery.
- The contact form prepares an email draft to `team@offshorite.com`.

## SEO, GEO, And Compliance

The website includes route-level metadata, canonical URLs, Open Graph and Twitter metadata, JSON-LD structured data, sitemap generation, robots.txt, llms.txt, crawlable fallback HTML, image alt text, multilingual content, cookie-consent-aware analytics, and accessibility-oriented UI patterns.

The automated compliance check validates core SEO/GEO assets, route wiring, JSON data, locale coverage, sitemap inputs, crawler files, and public-repo hygiene before each production build.

Some audit items require external setup outside the repository:

- Backlinks and domain authority require an ongoing link-building strategy.
- Social profile links should be added only after official Offshorite social accounts exist.
- SPF/DKIM/DMARC records must be configured in DNS for the email domain.
- A public phone number should be added only when Offshorite has an approved business phone number to publish.

## AI Disclosure

This codebase and website content were created with assistance from AI-based development tools and reviewed by a human maintainer.

## License

This project is licensed under the MIT License. See `LICENSE` for details.
