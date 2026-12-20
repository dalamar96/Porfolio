# Portfolio SEO maintenance
Canonical production origin: https://www.chadnaujoks.com (the bare domain redirects to www).

- Add case studies and journal entries to `data/portfolio-content.ts`. The case-study and journal route, homepage journal feed, and XML sitemap use this data.
- Add a descriptive, accurate page title and description in `data/seo.ts` for each new project or article. Canonical, Open Graph and Twitter Card metadata are generated from the same canonical URL.
- Dates in journal entries are actual publication dates; do not invent timestamps, results, credentials, ratings, or customer endorsements. Use a descriptive title, useful headings and internal links; avoid repetitive keywords or hidden content.
- `app/robots.ts` permits production crawling and points to the sitemap. Preview builds are noindex. The Sentry example and API routes are excluded from indexing; robots is not access control.
- The profile, website, article, collection and breadcrumb structured data describe visible page content and link stable author identifiers to real profiles. The branded Open Graph image is generated from source.
- After publishing, verify the production URLs and check `/robots.txt` and `/sitemap.xml`. If the owner has a verified Google Search Console property, submit the sitemap and inspect representative URLs. Use PageSpeed Insights and real Core Web Vitals for performance monitoring; SEO improvements don't guarantee ranking or indexing.
- Do not insert tracking or verification IDs unless the owner has supplied them or the account is verified. 
