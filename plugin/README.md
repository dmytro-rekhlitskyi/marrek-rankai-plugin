# RankAI for Claude Code

Audit your website for search engines (SEO), AI answers (GEO) and answer boxes (AEO) without leaving Claude Code. The
plugin reads both the live site and the code behind it, so a finding points to the page and, where it can, to the file.
Then it can fix the free, code-level problems on a separate git branch.

Made by [MARREK](https://rankai.marrek.app). Works on its own; a RankAI account is optional.

## Install

You need Claude Code 2.1.292 or newer, [Node.js](https://nodejs.org) 22 or newer with npm, and git. In a terminal:

```bash
claude plugin install seo-geo-aeo --marketplace dmytro-rekhlitskyi/marrek-rankai-plugin
```

Then open Claude Code in your site's repository and run:

```
/seo-geo-aeo:audit example.com
```

**The first session downloads about 700 MB in the background:** Chromium, Playwright and Lighthouse, into the plugin's own
data folder. They are used to compare rendered pages with the original HTML and to measure speed. Until the download is
done, audits run without those two checks and say so.

## Commands

| Command | What it does |
| --- | --- |
| `/seo-geo-aeo:audit [domain]` | Runs 25 checks, reviews the content of up to 6 key pages, gives SEO, GEO and AEO scores, the top problems and the quick wins. Saves the report in `.seo-audit/reports/`. Does not edit your project's files. |
| `/seo-geo-aeo:fix [check ids]` | Builds the site locally, shows the list of changes and asks you to confirm it. Then fixes one check per commit on a `rankai/fix-<date>` branch and repeats the check after each fix. |
| `/seo-geo-aeo:content <topic>` | Writes a brief and, after you confirm it, a draft page in your project's format on a `rankai/content-<date>` branch. Facts without a source are marked for you to verify. |

`fix` and `content` never push, merge or publish. You review the branch and decide.

`fix` has instructions for Next.js, Nuxt, Astro, SvelteKit, Remix and static sites. For WordPress it gives a plan of steps
for the admin panel and changes nothing.

## Connect the RankAI console (optional)

With a project token, audits also go to the [RankAI console](https://rankai.marrek.app), which keeps their history, tracks
each problem until it is fixed and shows how AI assistants mention your brand.

1. Create a project in the console and copy its token: Settings → Plugin tokens.
2. In Claude Code run `/plugin configure seo-geo-aeo@rankai` and paste the token. Leave the address as it is.

Not installed yet? The console shows an install command with the token already in it.

## Your code and data

- The plugin runs on your computer. Without a token no report leaves it.
- With a token, the console receives the audit report: findings, URLs, file paths and code excerpts of up to 20 lines,
  filtered for keys and passwords. After `fix` it also receives the branch name, the commit and the changed file names;
  after `content`, the title, the prompts and the file names of the draft.
- `.env` files, keys and files ignored by git are not read by the audit.
- The audit requests pages of your site and public addresses it needs for the checks, such as the IP lists search and AI
  bots publish. Claude Code itself sends what it reads to Anthropic, as in any session.

[Privacy policy](https://rankai.marrek.app/privacy)

## Update and remove

Claude Code does not update plugins from this kind of marketplace by itself unless you turn that on in `/plugin` →
Marketplaces. To update by hand:

```bash
claude plugin marketplace update rankai
claude plugin update seo-geo-aeo@rankai
```

To remove the plugin: `claude plugin uninstall seo-geo-aeo@rankai`.

## If something does not work

- **The audit says the browser is still installing.** Wait a few minutes and run it again.
- **The browser did not install.** The audit prints the path to the log and the command that tries again.
- **The tools do not start.** Check that `node --version` in the same terminal shows 22 or newer, then restart Claude Code.

Anything else: [open an issue](https://github.com/dmytro-rekhlitskyi/marrek-rankai-plugin/issues) or write to
<marrek@marrek.app>. Do not put tokens in an issue.

## Licence

Free to use, including at work and on your clients' sites. You may not distribute or resell the plugin. All rights stay
with the author. See [LICENSE.md](LICENSE.md). The files in `server/` are built and minified; the source is not public.
