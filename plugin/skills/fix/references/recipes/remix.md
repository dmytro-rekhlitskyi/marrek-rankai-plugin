# Recipe: Remix / React Router (framework mode)

Checked only against the React Router documentation on 2026-12-13, not yet on a real project. Head tags come from each route module's `meta` (and `links`) export, rendered by `<Meta />` and `<Links />` in `app/root.tsx`; robots and sitemaps are resource routes.

## robots

`public/robots.txt` (edit as in the static recipe) or a resource route (`robots[.]txt.ts`, a `loader` returning a `Response` with the text, no default export).

## sitemap

A resource route (`sitemap[.]xml.ts`) whose `loader` builds the XML from the site's data. Fix what it lists; `lastmod` only from real content dates.

## meta

`export function meta()` in the route module returns `[{ title }, { name: 'description', content }]`. The deepest matching route replaces the whole array: repeat shared tags or merge from `matches`.

## canonical

A descriptor `{ tagName: 'link', rel: 'canonical', href: 'https://…' }` in the route's `meta`, with the production origin.

## hreflang

`{ tagName: 'link', rel: 'alternate', hrefLang: 'uk', href: '…' }` descriptors in `meta`, from the project's locale map; every language version lists the same set.

## jsonLd

`{ 'script:ld+json': object }` in the `meta` array, or a `<script type="application/ld+json">` rendered in the route component.

## dates

The data the `loader` returns feeds the byline and the JSON-LD; fix the data source.

## redirects

`throw redirect('/new', 301)` in a `loader`, or the server / host config. Replace a chain with a direct redirect.

## noindex

`{ name: 'robots', content: '…' }` in `meta`, or an `X-Robots-Tag` set in `headers` / the server. Remove the blocking directives for pages that must be indexed.

## build-and-preview

`npm ci`, `npm run build`, then `npm start` (or `npx react-router-serve ./build/server/index.js`) with `PORT=3100`. Public values from `.env.example` on the command line.

## pitfalls

- A child route's `meta` replaces the parent's: a missing description often means a route that forgot to repeat it.
- Resource routes need the `[.]` escape in file names (`sitemap[.]xml.ts`).
