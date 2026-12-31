# Recipe: Next.js (App Router)

Checked only against the Next.js documentation on 2026-12-13, not yet on a real project. Next.js generates robots, the sitemap and head tags from files in `app/`: change those files, never `.next/`. Pages Router projects (`pages/`) use `next/head` and `next-sitemap` instead; follow what the project already uses.

## robots

`app/robots.ts` returns `MetadataRoute.Robots`: `rules` is one object or an array of `{ userAgent, allow, disallow }`. A `robots-lines` target for a bot becomes its own rule object, e.g. `{ userAgent: 'OAI-SearchBot', allow: '/' }`. A static `public/robots.txt` instead: edit the file as in the static recipe.

## sitemap

`app/sitemap.ts` returns `MetadataRoute.Sitemap`: `{ url, lastModified, alternates: { languages } }` entries, often built from the data that drives the pages (posts, products). Fix the entry builder or its data; `lastModified` only from real content dates. `generateSitemaps` splits big sitemaps.

## meta

`export const metadata` or `export async function generateMetadata()` in `page.tsx` / `layout.tsx`: `title` (or `title.template` in the root layout), `description`. Keep one `<h1>` in the page component.

## canonical

`metadata.alternates.canonical` — relative paths resolve against `metadataBase` (set it in the root layout to the production origin). Fix `metadataBase` when every canonical is wrong; a page's `alternates` when one is.

## hreflang

`metadata.alternates.languages`: `{ 'en-US': '/en', 'uk-UA': '/uk', 'x-default': '/en' }` per page, usually from a helper that maps the route to its locales. Every language version must list the same set.

## jsonLd

A `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(object) }} />` in the page or layout component (server component). Put the target object where the project already renders that type.

## dates

Article dates come from the content source (MDX frontmatter, CMS) and feed the visible byline and the Article JSON-LD. Fix the source or the component that renders both.

## redirects

`next.config.(js|ts)` → `async redirects()` returning `{ source, destination, permanent: true }` (308) — or middleware. Replace a chain with a direct rule.

## noindex

`metadata.robots` (`{ index: false }`) in a page or layout, or an `X-Robots-Tag` from `next.config` `headers()` or middleware. Remove it for pages that must be indexed.

## build-and-preview

`npm ci`, then `npx next build` and `npx next start -p 3100`; use `http://127.0.0.1:3100` as `preview_url`. Public environment values (`NEXT_PUBLIC_…`) from `.env.example` on the command line; never create or read `.env`.

## pitfalls

- `metadataBase` from an environment variable: build with the production value.
- A child `metadata` replaces, not merges, nested objects such as `alternates` and `openGraph`.
- Route groups `(group)` do not appear in URLs; map findings by URL, not by folder name.
