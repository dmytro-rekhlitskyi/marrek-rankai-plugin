# Recipe: SvelteKit

Checked only against the SvelteKit documentation on 2026-12-13, not yet on a real project. Head tags are written with `<svelte:head>` in pages and layouts; robots and sitemaps are files in `static/` or `+server.ts` endpoints.

## robots

`static/robots.txt` (edit as in the static recipe) or `src/routes/robots.txt/+server.ts` returning a `Response` with the text (`export const prerender = true` for static output).

## sitemap

`src/routes/sitemap.xml/+server.ts` building the XML from the routes and data the site has (often prerendered). Fix the list it builds; `lastmod` only from real content dates.

## meta

`<svelte:head><title>…</title><meta name="description" content="…" /></svelte:head>` in `+page.svelte`, or in the root `+layout.svelte` from `page.data` that each `load` returns. Fix the `load` data or the head block.

## canonical

`<link rel="canonical" href="https://…{page.url.pathname}" />` in the root layout's `<svelte:head>`, with the production origin from config, not from the request.

## hreflang

`<link rel="alternate" hreflang=…>` in the layout's `<svelte:head>`, from the project's locale map (paraglide, typesafe-i18n, own helper).

## jsonLd

`{@html '<script type="application/ld+json">' + JSON.stringify(object) + '</script>'}` inside `<svelte:head>` in the page or layout.

## dates

The post data that `load` returns feeds the byline and the JSON-LD; fix the data source.

## redirects

`redirect(301, '/new')` from `@sveltejs/kit` in a `load` or in `hooks.server.ts`; or the adapter's host config for static output.

## noindex

`<meta name="robots">` in `<svelte:head>`, or `setHeaders({ 'x-robots-tag': … })` in `load` / hooks. Remove the blocking directives for pages that must be indexed.

## build-and-preview

`npm ci`, `npx vite build`, then `npx vite preview --port 3100`; with `adapter-static`, serve `build/` with `serve_static`. Public values (`PUBLIC_…`) from `.env.example` on the command line.

## pitfalls

- Head tags set only in client-side code are not in the server HTML.
- `page.url.origin` is the request's origin: use the production origin for canonicals.
