# Recipe: Nuxt

Nuxt 3/4 with the Nuxt SEO modules (`@nuxtjs/robots`, `@nuxtjs/sitemap`, `@nuxtjs/i18n`, optionally `nuxt-schema-org` or the `@nuxtjs/seo` bundle). Values are generated: change the config, the page or the composable that generates them, never files in `.output/` or `.nuxt/`. Checked against the Nuxt SEO documentation (nuxtseo.com) on 2026-12-13.

## robots

`nuxt.config.ts` → `robots`. Top-level `allow` / `disallow` build the `*` group; `groups: [{ userAgent, allow, disallow, comment }]` adds groups (`userAgent` is a string or an array). A `robots-lines` target for a bot becomes a group: `{ userAgent: 'OAI-SearchBot', allow: ['/'] }`; removed lines leave its `disallow`. Check `routeRules` too: a `robots: false` rule there also blocks.

## sitemap

`nuxt.config.ts` → `sitemap`: `exclude` / `include` filter URLs (they also filter `sources`), `urls` adds static URLs, `sources` points at server handlers (`server/api/__sitemap__/*.ts` with `defineSitemapEventHandler`) that return `{ loc, lastmod, alternatives }`. Fix a URL by fixing what its source returns or by excluding it; `lastmod` only from real content dates (ISO strings).

## meta

`useSeoMeta({ title, description })` or `useHead({ title })` in the page (or a layout / composable used by the template), often with texts from i18n locale files (`i18n/locales/<lang>.json`). Change the text where it lives; keep one `<h1>` in the page component.

## canonical

The SEO utils (`site.url` in `nuxt.config.ts` → `site`) generate a canonical from `site.url` + the route. A page-level `useHead({ link: [{ rel: 'canonical', href }] })` replaces it (canonicals dedupe by `rel`). Fix `site.url` when every canonical is wrong; fix the page when one is.

## hreflang

`@nuxtjs/i18n`: `useLocaleHead()` in `app.vue` (or the layout) passed to `useHead` renders alternates; they need `i18n.baseUrl` (absolute, the production origin) and every locale's `language` code. A missing `x-default` or a one-way pair usually means a page without a translation route, or a `useHead` that drops `link` from `useLocaleHead()`.

## jsonLd

Either `nuxt-schema-org` (`useSchemaOrg([defineOrganization({…}), defineArticle({…})])`, site-wide identity in `nuxt.config.ts` → `schemaOrg.identity`), or `useHead({ script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(object) }] })` in pages and shared helpers (a `schema.ts` that builds nodes). Put the target object where the project already builds that type; keep existing `@id` references working.

## dates

Article dates come from the post's metadata (frontmatter, a posts module, a CMS) and feed both the visible byline and `datePublished` / `dateModified`. Fix the metadata or the component that renders it, not one output.

## redirects

`nuxt.config.ts` → `routeRules: { '/old': { redirect: { to: '/new', statusCode: 301 } } }`, or the reverse proxy (nginx) / CDN when the redirect lives there — then it is a plan.

## noindex

`routeRules: { '/path': { robots: false } }` or a `robots` value there; `useRobotsRule()` in a page; the `X-Robots-Tag` header the robots module adds from these rules. Remove the rule for pages that must be indexed; keep it for private sections.

## build-and-preview

From the app folder (in a monorepo, the folder with `nuxt.config.ts`): install with `npm ci` (or the project's package manager), build with `npx nuxt build`, start with `PORT=3100 node .output/server/index.mjs`, and use `http://127.0.0.1:3100` as `preview_url`. Pass the public environment values the build needs on the command line from `.env.example` (`NUXT_PUBLIC_…=… npx nuxt build`); never create or read `.env`. Rebuild after each group.

## pitfalls

- `site.url` and `i18n.baseUrl` from the environment: a local build with the production values must still print production URLs.
- Pages with `ssr: false` in `routeRules` render on the client: their tags are not in the HTML the auditor reads.
- Locale prefixes (`prefix_except_default`): the default language has no prefix; fix both language versions of a page.
- Content in locale JSON files: change both languages.
