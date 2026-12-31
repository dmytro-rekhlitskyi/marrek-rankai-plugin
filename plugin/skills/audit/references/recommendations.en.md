<!-- Generated from packages/catalog (catalog 2026.12, en). Do not edit by hand. -->

# Recommendations (2026.12, en)

## ACC-01 · AI search bots in robots.txt

- Fails when: robots.txt disallows OAI-SearchBot, Claude-SearchBot or PerplexityBot from pages that should appear in AI answers.
- Fix: Allow the AI search bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot) in robots.txt. Decide on training bots (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) separately, by company policy: blocking them does not remove you from AI search.
- Effect: The site becomes eligible to be cited in ChatGPT Search, Claude and Perplexity answers. (About 24 hours for ChatGPT Search, per OpenAI.)
- Cost: free · Effort: S · Fix mode: auto · Severity: critical · Areas: geo
- Sources: [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Google Search Central: Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)

## ACC-02 · Googlebot and Bingbot access

- Fails when: robots.txt blocks Googlebot or Bingbot from important sections, or from the CSS and JavaScript needed to render pages.
- Fix: Remove the Disallow rules that cover indexable sections, CSS or JS. Block only private areas (admin, cart, internal search).
- Effect: Google and Bing can crawl and render the pages; AI Overviews, AI Mode and Copilot draw on the same index. (Days to weeks, after recrawl.)
- Cost: free · Effort: S · Fix mode: auto · Severity: critical · Areas: seo
- Sources: [Google Search Central: Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## ACC-03 · Bot blocking at the WAF or CDN

- Fails when: A request with a search or AI search bot user agent gets 403, 429 or a challenge page while a browser gets the page.
- Fix: Add allow rules for verified search and AI search bots in the CDN or WAF (for Cloudflare: AI Crawl Control and bot settings). Verify bots by published IP ranges, not only by user agent.
- Effect: Bots that robots.txt allows can actually fetch the pages. (Hours after the rule change.)
- Cost: free · Effort: S · Fix mode: plan · Severity: high · Areas: geo
- Sources: [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Google Search Central: HTTP status codes, network and DNS errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

## ACC-04 · noindex, nosnippet and max-snippet

- Fails when: Pages that should be indexed carry noindex, nosnippet or a restrictive max-snippet in a meta tag or X-Robots-Tag header.
- Fix: Remove noindex and nosnippet from pages meant for search. Use data-nosnippet on specific fragments instead of blocking the whole page.
- Effect: The pages can be indexed and quoted in snippets, AI Overviews and AI Mode. (Days to weeks, after recrawl.)
- Cost: free · Effort: S · Fix mode: auto · Severity: critical · Areas: seo, geo
- Sources: [Google Search Central: Robots meta tag, data-nosnippet and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## REN-01 · Content in the initial HTML

- Fails when: Without JavaScript, less than 80% of the page text is visible (the threshold is configurable).
- Fix: Render key routes on the server: SSR, static generation or prerendering. Keep the main text, headings, links and JSON-LD in the HTML response.
- Effect: GPTBot, ClaudeBot and PerplexityBot do not execute JavaScript; server-rendered text becomes visible to them. (Weeks of development, then recrawl.)
- Cost: free · Effort: L · Fix mode: plan · Severity: critical · Areas: geo, seo
- Sources: [Vercel and MERJ: The rise of the AI crawler (2024)](https://vercel.com/blog/the-rise-of-the-ai-crawler), [Google Search Central: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## TEC-01 · XML sitemap

- Fails when: The sitemap lists URLs that do not return 200 or are not canonical, has no lastmod, or is not referenced in robots.txt.
- Fix: Generate the sitemap from canonical, indexable URLs with a real lastmod, and add a Sitemap: line to robots.txt.
- Effect: Faster discovery and recrawl of new and updated pages. (Weeks.)
- Cost: free · Effort: S · Fix mode: auto · Severity: medium · Areas: seo
- Sources: [Google Search Central: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## TEC-02 · Redirects and status codes

- Fails when: Redirect chains longer than one hop, internal links to 404 pages, or soft 404s (an error page answered with 200).
- Fix: Point redirects straight at the final URL, update internal links to the final address, and return 404 or 410 for missing pages.
- Effect: Less wasted crawl budget and no link equity lost in chains. (Weeks.)
- Cost: free · Effort: M · Fix mode: auto · Severity: high · Areas: seo
- Sources: [Google Search Central: Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects), [Google Search Central: HTTP status codes, network and DNS errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

## TEC-03 · Canonical URLs and duplicates

- Fails when: A page has no self-referencing canonical, its canonical conflicts with noindex, or the same page answers under www/non-www, http/https, with and without a trailing slash or with parameters.
- Fix: Pick one URL version, 301-redirect the others to it, and add a self-referencing canonical to every indexable page.
- Effect: Signals consolidate on one URL; duplicates stop competing. (Weeks to a month.)
- Cost: free · Effort: M · Fix mode: auto · Severity: high · Areas: seo
- Sources: [Google Search Central: How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## TEC-04 · Mobile version

- Fails when: Pages have no viewport meta tag, or the mobile version shows less content than desktop.
- Fix: Use a responsive layout with a viewport meta tag and the same main content, headings, links and structured data on mobile and desktop.
- Effect: Google indexes the mobile version; nothing is lost from the index. (Weeks.)
- Cost: free · Effort: M · Fix mode: plan · Severity: high · Areas: seo
- Sources: [Google Search Central: Mobile-first indexing best practices](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)

## TEC-05 · hreflang

- Fails when: Language versions do not link back to each other, language codes are invalid, or x-default is missing.
- Fix: List every language version on every version, including itself, with valid ISO codes (uk, not ua) and an x-default.
- Effect: Searchers get the page in their language; versions stop competing. (One to three months.)
- Cost: free · Effort: M · Fix mode: auto · Severity: medium · Areas: seo
- Sources: [Google Search Central: Localized versions of your pages](https://developers.google.com/search/docs/specialty/international/localized-versions)

## TEC-06 · Internal linking

- Fails when: Orphan pages (no internal links to them) or pages more than 3 clicks from the home page.
- Fix: Link to every indexable page from a hub or parent page, add breadcrumbs, and keep important pages within 3 clicks of the home page.
- Effect: Pages are found and crawled more often and receive internal link equity. (One to three months.)
- Cost: free · Effort: M · Fix mode: plan · Severity: medium · Areas: seo
- Sources: [Google Search Central: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

## TEC-07 · Core Web Vitals

- Fails when: At the 75th percentile LCP is over 2.5 s, INP over 200 ms or CLS over 0.1 (field data from CrUX, lab data when field data is missing).
- Fix: Shrink the JavaScript bundle, serve images in modern formats with set dimensions, preload the LCP image and fonts, and reserve space for late content.
- Effect: Better page experience; a moderate ranking signal. (CrUX reflects changes over a 28-day window.)
- Cost: free · Effort: L · Fix mode: plan · Severity: medium · Areas: seo
- Sources: [Google Search Central: Understanding Core Web Vitals and Google search results](https://developers.google.com/search/docs/appearance/core-web-vitals), [web.dev: Web Vitals](https://web.dev/articles/vitals)

## MET-01 · Title, description and H1

- Fails when: Title, meta description or H1 is empty or duplicated across pages, or a page has more than one H1.
- Fix: Write title, description and H1 templates per page type so every page gets a unique, descriptive set and a single H1.
- Effect: Clearer title links and snippets; higher CTR after recrawl. (Weeks.)
- Cost: free · Effort: S · Fix mode: auto · Severity: medium · Areas: seo
- Sources: [Google Search Central: Influencing your title links](https://developers.google.com/search/docs/appearance/title-link), [Google Search Central: Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet)

## SCH-01 · JSON-LD validity

- Fails when: JSON-LD does not parse, fails schema.org validation, or states facts (prices, names, ratings) that differ from the visible text.
- Fix: Fix the syntax and generate the markup from the same data that renders the page, so it always matches the visible text.
- Effect: Markup becomes eligible for rich results; no risk of a manual action for misleading markup. (Weeks.)
- Cost: free · Effort: S · Fix mode: auto · Severity: high · Areas: seo, aeo
- Sources: [Google Search Central: General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## SCH-02 · Organization and sameAs

- Fails when: There is no Organization markup, or it lacks name, logo, url or sameAs links to official profiles (Wikidata, LinkedIn, social networks).
- Fix: Add Organization JSON-LD on the home or About page with name, url, logo, contact details and sameAs links to every official profile.
- Effect: Search engines and AI systems tie the brand to one entity; groundwork for a knowledge panel. (Months.)
- Cost: free · Effort: S · Fix mode: auto · Severity: medium · Areas: aeo
- Sources: [Google Search Central: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)

## SCH-03 · BreadcrumbList, Article and Product

- Fails when: Templates that need it have no BreadcrumbList, Article (with author and dates) or Product markup.
- Fix: Add BreadcrumbList to nested pages, Article with author, datePublished and dateModified to posts, and Product with offers to product pages, built from page data.
- Effect: Rich results and clearer page context for search engines. (Weeks.)
- Cost: free · Effort: M · Fix mode: auto · Severity: low · Areas: seo
- Sources: [Google Search Central: Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [Google Search Central: Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)

## SCH-04 · FAQPage and HowTo markup

- Fails when: FAQPage or HowTo markup is used in the hope of rich results.
- Fix: No action needed: the markup is valid and harmless, but Google no longer shows FAQ or HowTo rich results. Do not count on them.
- Effect: Sets expectations; Bing and other systems may still read the markup. (—)
- Cost: no action needed · Effort: S · Fix mode: none · Severity: info · Areas: aeo
- Sources: [Google Search Central blog: Changes to HowTo and FAQ rich results (2023)](https://developers.google.com/search/blog/2023/08/howto-faq-changes), [The HOTH: Google deprecates FAQ rich results (2026)](https://www.thehoth.com/blog/google-faq-rich-results-deprecated/)

## CON-01 · Answer-first sections

- Fails when: A question heading (H2/H3) is not followed by a short direct answer: the first paragraph is missing or longer than 60 words.
- Fix: Answer the question in the first one or two sentences under the heading (ideally 40–60 words), then expand with lists, steps or a table.
- Effect: More featured snippets, PAA answers and citations in AI Overviews. (Weeks after recrawl.)
- Cost: free · Effort: M · Fix mode: plan · Severity: medium · Areas: aeo, geo
- Sources: [Seer Interactive: Trex AI Overviews case study](https://www.seerinteractive.com/work/case-studies/trex-ai-overviews)

## CON-02 · Facts, quotes and sources

- Fails when: An informational page has fewer than two of three signals: statistics or numbers, attributed expert quotes, links to sources.
- Fix: Add specific numbers with dates, quotes from named experts and links to primary sources. Your own data counts the most.
- Effect: In the GEO study, statistics, quotes and sources raised visibility in generative answers by up to 40%. (Weeks to months.)
- Cost: free_or_paid · Effort: M · Fix mode: plan · Severity: medium · Areas: geo
- Sources: [Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024)](https://arxiv.org/abs/2311.09735), [Google Search Central: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## CON-03 · Author and dates

- Fails when: An article has no visible author, publication date or update date, or its Article markup has no dateModified.
- Fix: Add an author block with a link to the author page and visible published and updated dates to the article template, and mirror them in Article markup.
- Effect: Stronger trust signals and visible freshness for search and AI systems. (Weeks.)
- Cost: free · Effort: S · Fix mode: auto · Severity: medium · Areas: seo, geo
- Sources: [Google Search Central: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [Google Search Central: Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)

## CON-04 · Templated content

- Fails when: A noticeable share of pages are near-duplicates of each other (the threshold is calibrated on the pilot).
- Fix: Merge near-identical pages into one or give each page its own facts, examples and data. Do not generate pages for every query variation.
- Effect: Removes the risk of scaled content abuse and concentrates signals on useful pages. (Months; usually visible after a core update.)
- Cost: free · Effort: L · Fix mode: plan · Severity: high · Areas: seo
- Sources: [Google Search Central: Spam policies — scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies), [Google Search Central: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## CON-05 · Comparison pages

- Fails when: There are no “best X for Y”, “X vs Y” or alternatives pages for the product prompts of the project.
- Fix: Write honest comparison and “best for” pages per audience segment, with criteria, a table and when a competitor is the better choice.
- Effect: Pages that match how people ask AI assistants to compare products. (Weeks to a month.)
- Cost: free · Effort: M · Fix mode: plan · Severity: low · Areas: geo
- Sources: [TopCited: GEO case studies primer (Ramp, Webflow and others)](https://topcited.ai/blog/geo-case-studies-primer)

## ENT-01 · Name, address, phone (NAP)

- Fails when: The business name, address or phone on the site differs between pages or from the Google Business Profile and project settings.
- Fix: Use one exact spelling of the name, address and phone on the site, in Organization markup and in Google Business Profile.
- Effect: Consistent entity data for local search and AI answers. (Weeks to months.)
- Cost: free · Effort: S · Fix mode: plan · Severity: medium · Areas: aeo, seo
- Sources: [Google Business Profile Help: Tips to improve your local ranking](https://support.google.com/business/answer/7091), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## LOG-01 · Bot errors in server and CDN logs

- Fails when: AI bots or Googlebot often get 4xx or 5xx responses (more than 5% of their requests).
- Fix: Find the URLs that fail for bots, fix the errors or broken links behind them, and lift rate limits that hit verified bots.
- Effect: Bots fetch pages reliably; crawl budget is not wasted on errors. (Weeks.)
- Cost: free · Effort: M · Fix mode: plan · Severity: medium · Areas: seo, geo
- Sources: [Google Search Central: Crawl budget management for large sites](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget), [Google Search Central: HTTP status codes, network and DNS errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

## INF-01 · llms.txt

- Fails when: Only records whether /llms.txt exists.
- Fix: Optional, low priority. Data from Ahrefs, Otterly and SE Ranking shows no link between llms.txt and AI citations, and Google says it is not needed.
- Effect: No proven effect on AI visibility. (—)
- Cost: no action needed · Effort: S · Fix mode: none · Severity: info · Areas: geo
- Sources: [Otterly.AI: The llms.txt experiment](https://otterly.ai/blog/the-llms-txt-experiment/), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## OFF-01 · Brand mentions off-site

- Fails when: The brand is mentioned on Reddit, YouTube and in the media noticeably less than competitors.
- Fix: Build presence where AI answers cite sources: useful Reddit threads, YouTube videos, industry media and review sites. The report lists the threads and videos AI answers already cite.
- Effect: Brand mentions correlate with AI Overview visibility at 0.664, versus 0.218 for backlinks (Ahrefs, 75,000 brands). (3–12 months.)
- Cost: paid · Effort: L · Fix mode: none · Severity: high · Areas: geo
- Sources: [TDM Insights: Brand mentions beat backlinks in Ahrefs’ own data](https://tdminsights.com/insights/brand-mentions-beat-backlinks-in-ahrefs-own-data/), [Profound: The data on Reddit and AI search](https://www.tryprofound.com/blog/the-data-on-reddit-and-ai-search)

## OFF-03 · Share of AI answers

- Fails when: The brand appears in AI answers less often than competitors, taking the confidence interval into account.
- Fix: Cover the prompts and fan-out sub-queries where only competitors appear (use the content skill), and build mentions on the sources those answers cite.
- Effect: A higher appearance rate across engines, measured over many runs. (1–3 months.)
- Cost: paid · Effort: L · Fix mode: none · Severity: high · Areas: geo
- Sources: [Etavrian: AI brand recommendation instability study (SparkToro and Gumshoe, 2026)](https://www.etavrian.com/news/ai-brand-recommendation-instability-study), [Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024)](https://arxiv.org/abs/2311.09735)

## SRP-01 · Featured snippets, PAA and AI Overviews

- Fails when: The site rarely wins featured snippets, People Also Ask answers or AI Overview citations for the project keywords.
- Fix: Rewrite the pages that rank for these keywords answer-first: the direct answer under a question heading, then a list or table.
- Effect: In the Trex case, answer-first pages won 2.8 times more AI Overview citations and 71% more clicks (Seer Interactive). (Weeks.)
- Cost: free_or_paid · Effort: M · Fix mode: none · Severity: medium · Areas: aeo
- Sources: [Seer Interactive: Trex AI Overviews case study](https://www.seerinteractive.com/work/case-studies/trex-ai-overviews), [Ahrefs: AI Overviews reduce clicks (2026 update)](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update), [SerpApi: pricing](https://serpapi.com/pricing)

## FAC-01 · Brand facts in AI answers

- Fails when: An AI answer contradicts the brand facts in the project settings: price, plans, features or contacts.
- Fix: Update the pages the answer cites: your own pricing and feature pages first, then outdated listings and reviews on other sites.
- Effect: AI answers stop repeating wrong prices and features. (Weeks, depending on recrawl of the cited sources.)
- Cost: free · Effort: M · Fix mode: none · Severity: high · Areas: geo, aeo
- Sources: [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## FAN-01 · Query fan-out coverage

- Fails when: The search sub-queries models run for the project prompts are not covered by pages of the site.
- Fix: Turn uncovered sub-queries into briefs and pages with the content skill: extend an existing page where it fits, create a new one only for a distinct need.
- Effect: More pages that models find when they research the prompt. (1–3 months.)
- Cost: free · Effort: M · Fix mode: none · Severity: medium · Areas: geo
- Sources: [Gemini API: Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)
