# Next.js 16 maintenance

- Next.js 16.5.3, React 19 and directly compatible dependencies. Use the committed npm lockfile; no peer dependency overrides.
- Async App Router parameters preserve existing static case study and journal URLs. The design, copy, sitemap, metadata and retrieval lab are unchanged.
- Removed the public Sentry example page and intentionally failing example API. Keep real Sentry initialization and source map integration on Vercel production only; local/preview builds do not submit telemetry to the live Sentry project. No change to the existing production deployment until review.
- ESLint now runs directly with a flat configuration. The current public pages and their components pass focused lint. The stricter current React Hooks rules report pre-existing issues in unused legacy template components; these should be handled separately rather than suppressed.
- Before promotion, verify the preview's 18 sitemap URLs, unique metadata, canonical links, JSON-LD, social image, noindex, lab tests and former example routes returning 404. Review the design and interactions in a browser. Check real Sentry monitoring on the production release without recreating public crash endpoints.
