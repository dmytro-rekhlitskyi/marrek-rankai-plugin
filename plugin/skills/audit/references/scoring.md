<!-- Generated from packages/catalog (catalog 2026.12) and packages/catalog/src/scoring.ts. Do not edit by hand. -->

# Scores

Each area (SEO, GEO, AEO) gets a score from 0 to 100:

    Score = 100 · Σ wᵢ·pᵢ / Σ wᵢ   over the applicable checks of the area

- wᵢ is the weight of the check's severity (table below); pᵢ is the share of checked pages or items that passed.
- Skipped and errored checks, checks that do not apply to the site and info checks (weight 0) are left out.
- An area with no weight left has no score.
- A quick win is a finding with a free fix, effort S and severity critical or high.

| Severity | Weight |
| --- | --- |
| critical | 10 |
| high | 5 |
| medium | 2 |
| low | 1 |
| info | 0 |

## Checks

| Check | Title | Severity | Weight | Areas |
| --- | --- | --- | --- | --- |
| ACC-01 | AI search bots in robots.txt | critical | 10 | geo |
| ACC-02 | Googlebot and Bingbot access | critical | 10 | seo |
| ACC-03 | Bot blocking at the WAF or CDN | high | 5 | geo |
| ACC-04 | noindex, nosnippet and max-snippet | critical | 10 | seo, geo |
| REN-01 | Content in the initial HTML | critical | 10 | geo, seo |
| TEC-01 | XML sitemap | medium | 2 | seo |
| TEC-02 | Redirects and status codes | high | 5 | seo |
| TEC-03 | Canonical URLs and duplicates | high | 5 | seo |
| TEC-04 | Mobile version | high | 5 | seo |
| TEC-05 | hreflang | medium | 2 | seo |
| TEC-06 | Internal linking | medium | 2 | seo |
| TEC-07 | Core Web Vitals | medium | 2 | seo |
| MET-01 | Title, description and H1 | medium | 2 | seo |
| SCH-01 | JSON-LD validity | high | 5 | seo, aeo |
| SCH-02 | Organization and sameAs | medium | 2 | aeo |
| SCH-03 | BreadcrumbList, Article and Product | low | 1 | seo |
| SCH-04 | FAQPage and HowTo markup | info | 0 | aeo |
| CON-01 | Answer-first sections | medium | 2 | aeo, geo |
| CON-02 | Facts, quotes and sources | medium | 2 | geo |
| CON-03 | Author and dates | medium | 2 | seo, geo |
| CON-04 | Templated content | high | 5 | seo |
| CON-05 | Comparison pages | low | 1 | geo |
| ENT-01 | Name, address, phone (NAP) | medium | 2 | aeo, seo |
| LOG-01 | Bot errors in server and CDN logs | medium | 2 | seo, geo |
| INF-01 | llms.txt | info | 0 | geo |
| OFF-01 | Brand mentions off-site | high | 5 | geo |
| OFF-03 | Share of AI answers | high | 5 | geo |
| SRP-01 | Featured snippets, PAA and AI Overviews | medium | 2 | aeo |
| FAC-01 | Brand facts in AI answers | high | 5 | geo, aeo |
| FAN-01 | Query fan-out coverage | medium | 2 | geo |
