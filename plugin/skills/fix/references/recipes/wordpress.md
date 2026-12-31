# Recipe: WordPress — plan only

WordPress keeps its SEO settings in the database and the admin, not in the repository, so `fix` edits nothing here. Give the user this plan, one step per finding, and say where each setting lives. Checked only against public documentation on 2026-12-13.

## robots

Settings → Reading → "Discourage search engines" must be off. The SEO plugin (Yoast: Tools → File editor; Rank Math: General Settings → Edit robots.txt) or a physical `robots.txt` in the web root holds the rules: add the bot's own group as the target says.

## sitemap

Yoast or Rank Math sitemaps (`/sitemap_index.xml`), or the core `/wp-sitemap.xml`. Exclude a URL in the plugin's settings (post type, taxonomy, single post); fix redirects and noindex pages it lists.

## meta

The SEO plugin's title and description templates (per post type) and the per-post fields in the editor. One `<h1>` comes from the theme's post title.

## canonical

The SEO plugin sets canonicals; a per-post "Canonical URL" field overrides it. Settings → General → Site Address must be the production origin.

## hreflang

A multilingual plugin (WPML, Polylang, TranslatePress) writes hreflang; check that every translation is linked in it.

## jsonLd

The SEO plugin's schema settings (Organization or Person, logo, social profiles) and per-post schema type.

## dates

The theme shows the author and the dates; the SEO plugin puts `datePublished` / `dateModified` in the Article schema.

## redirects

A redirect plugin (Redirection, Rank Math redirections) or the server config: replace a chain with a direct rule.

## noindex

The per-post "Allow search engines to show this post" (Yoast) or robots meta (Rank Math), and the plugin's settings per post type.

## build-and-preview

No local build: changes are made in the admin of a staging copy, then checked with an audit of that staging site.

## pitfalls

- A caching plugin or CDN may serve old HTML after a change: purge it before checking.
- Two SEO plugins at once print duplicate tags.
