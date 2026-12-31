# Recipe: Astro

Checked only against the Astro documentation on 2026-12-13, not yet on a real project. Head tags live in layouts (`src/layouts/*.astro`) and pages; robots and the sitemap come from `public/` files, endpoints or `@astrojs/sitemap`.

## robots

`public/robots.txt` (edit as in the static recipe) or an endpoint `src/pages/robots.txt.ts` exporting `GET` that returns the text (it can use `site` for the Sitemap line). Add the bot's own group as the target says.

## sitemap

`@astrojs/sitemap` in `astro.config.*` → `integrations: [sitemap({ filter, customPages, i18n })]`; it needs `site`. Exclude a URL with `filter`; fix wrong URLs at their page or with `serialize`. It writes `sitemap-index.xml`.

## meta

`<title>` and `<meta name="description">` in the base layout's `<head>`, usually from props each page passes (`title`, `description`) or from content collection frontmatter. Fix the props or the frontmatter.

## canonical

`<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site)} />` in the base layout; it needs `site` in `astro.config.*` set to the production origin.

## hreflang

`<link rel="alternate" hreflang=…>` in the layout, built from Astro's i18n routing (`getRelativeLocaleUrl`, `i18n.locales`) or the project's own locale map; `@astrojs/sitemap`'s `i18n` option adds alternates to the sitemap only.

## jsonLd

`<script type="application/ld+json" set:html={JSON.stringify(object)} />` in the layout or page.

## dates

Content collection frontmatter (`pubDate`, `updatedDate`) feeds the byline and the JSON-LD; fix the frontmatter or the layout.

## redirects

`astro.config.*` → `redirects: { '/old': '/new' }` (or `{ status: 301, destination }`), or the host's config (`_redirects`, `vercel.json`) for static output.

## noindex

`<meta name="robots">` in a layout or page, or headers from the host config. Remove the blocking directives for pages that must be indexed.

## build-and-preview

`npm ci`, `npx astro build`; static output: serve `dist/` with `serve_static`; server output: `npx astro preview --port 3100`. Public values from `.env.example` on the command line.

## pitfalls

- `site` must be the production origin, or canonicals and the sitemap point elsewhere.
- Trailing slashes follow `trailingSlash` in the config: keep canonicals consistent with it.
