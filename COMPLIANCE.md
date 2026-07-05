# Offshorite Compliance Baseline

This project follows these standards for every feature, page, and content update.

## SEO

- Every indexable route must call `useSeo` with a unique title, description, canonical path, and relevant structured data where applicable.
- Public routes must be included in `scripts/generate-sitemap.mjs`.
- Public website builds should keep static fallback content sourced from `src/data/siteMeta.json` so non-JavaScript crawlers can understand the core business, services, contact information, and important internal routes.
- Page titles should be specific, readable, and brand-aware.
- Descriptions should describe the page content clearly and avoid keyword stuffing.
- Images used as meaningful content need descriptive alt text. Decorative images must use empty alt text.
- External production URLs should use the canonical domain in `src/data/seoConfig.js`.

## GEO

- The site should expose machine-readable organization, website, webpage, service, blog, breadcrumb, and contact structured data where applicable.
- `public/llms.txt` should be generated from `src/data/siteMeta.json` and summarize Offshorite, the canonical URL, contact details, service areas, CMS platforms, technology focus, and preferred company summary for AI search and answer engines.
- Core service names should appear in initial HTML, titles, descriptions, page headings, and body content without keyword stuffing.
- Content should remain factual, concise, and entity-rich so AI crawlers can identify Offshorite, its location, services, and expertise.

## Accessibility

- Target WCAG 2.2 AA practices for color contrast, keyboard access, visible focus, form labels, landmarks, and reduced-motion preferences.
- All interactive controls must be keyboard operable and expose clear accessible names.
- Use semantic elements first: `main`, `nav`, `header`, `footer`, `section`, `article`, `button`, `a`, `label`.
- Use ARIA only when it improves semantics that native HTML cannot provide.
- Form fields must have labels, relevant `autocomplete` values where possible, and helpful error/help text where needed.
- Animated content must pause on hover/focus where appropriate and respect `prefers-reduced-motion`.
- Never hide focus outlines unless replacing them with an equally visible focus style.

## Content And Data

- Static business content, translation copy, service catalogs, client lists, tool lists, and homepage datasets should live in JSON under `src/data`.
- Components should read data through loader/adaptor modules rather than embedding business copy or large arrays inline.
- New visible strings must be added to every supported locale.
- Blog categories and posts live in `src/data/blog.json`. New articles should be added there with `slug`, `path`, SEO metadata, tags, keywords, dates, and structured body blocks.

## Privacy And Safety

- Cookie consent text and actions must be localized.
- Optional cookie choices must be persisted only after user action.
- External links that open a new tab must use `rel="noopener noreferrer"` and an accessible label when the new-tab behavior is not obvious.

## Verification

Before publishing:

- Run `pnpm build`. This automatically runs `scripts/check-compliance.mjs`, regenerates the sitemap, and then runs the production Vite build.
- Run `pnpm compliance` directly when you want a fast check without producing a build.
- Confirm `sitemap.xml` is current when routes, canonical URLs, or blog posts change.
- Confirm `robots.txt` links to the sitemap and `llms.txt` is present for AI search crawlers.
- Test keyboard navigation through header, language selector, service tabs, forms, cookie popup, and back-to-top control.
- Check responsive layouts at mobile, tablet, and desktop widths.

The automated compliance script validates JSON data, translation coverage, blog route wiring, sitemap data sources, stale external blog references, and obvious debug or AI-assistant markers. Manual browser and accessibility review is still required before major releases.
