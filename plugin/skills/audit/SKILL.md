---
name: audit
description: Full SEO, GEO and AEO audit of the project's website — the live site and the repository's code — with scores, the top problems, quick wins and a saved report. Use when the user asks to audit, check or score their site for search engines, AI answers or AI crawlers.
argument-hint: "[domain or local build URL]"
allowed-tools: mcp__plugin_seo-geo-aeo_audit__get_project_config, mcp__plugin_seo-geo-aeo_audit__detect_project, mcp__plugin_seo-geo-aeo_audit__list_routes, mcp__plugin_seo-geo-aeo_audit__serve_static, mcp__plugin_seo-geo-aeo_audit__check_crawler_access, mcp__plugin_seo-geo-aeo_audit__check_rendering, mcp__plugin_seo-geo-aeo_audit__check_technical, mcp__plugin_seo-geo-aeo_audit__check_meta, mcp__plugin_seo-geo-aeo_audit__check_structured_data, mcp__plugin_seo-geo-aeo_audit__check_links, mcp__plugin_seo-geo-aeo_audit__check_performance, mcp__plugin_seo-geo-aeo_audit__check_content, mcp__plugin_seo-geo-aeo_audit__check_entity, mcp__plugin_seo-geo-aeo_audit__check_llms_txt, mcp__plugin_seo-geo-aeo_audit__analyze_logs, mcp__plugin_seo-geo-aeo_audit__get_page, mcp__plugin_seo-geo-aeo_audit__build_report, mcp__plugin_seo-geo-aeo_audit__push_report, mcp__plugin_seo-geo-aeo_audit__get_content_gaps, Read, Write, Glob, Agent
---

# RankAI audit

You run the RankAI auditor through its MCP tools and report what it found. The tools decide what is a problem: never add, drop or soften findings, never invent or adjust scores. This skill does not edit project files; it only writes the content review file in step 4.

## 1. Settings

Call `get_project_config` with `repo_path` = the repository root (the current working directory unless the user names another).

- `source` is `local` or `cabinet`: continue.
- An error that there are no settings: ask the user for the production domain (for example `example.com`), call `get_project_config` again with `domain`, show the drafted `.seo-audit/project.json` and ask them to check the brand name, its variants, NAP and competitors before you go on.

From here on, talk to the user in the report language (`config.project.report_language`: `en` or `uk`).

## 2. Project profile and sample

Call `detect_project` with `repo_path`, then `list_routes` with `repo_path`.

- If the user gave a local build address (`http://localhost:…`, `http://127.0.0.1:…`) or asked to check the local build, pass it to `list_routes` as `preview_url`. The local build is then audited as the production site; checks that need the real site (CDN, speed, logs, rendering) are skipped. For a folder of a static site, start it first with `serve_static` and use the `url` it returns.

Tell the user in a few lines: the framework, the languages, how many URLs were sampled and from which templates, and the warnings that matter:

- `browser_installing`: the plugin is still installing its browser in the background (first run). This audit goes without rendering and lab speed checks; suggest running it again in a few minutes.
- `browser_install_failed: <log>`: installing the browser failed. Show the log path and the retry command `node "${CLAUDE_PLUGIN_ROOT}/hooks/setup.mjs" --foreground`.
- `preview: <url>`: a preview run of the local build.

## 3. Checks

With the `run_id` call `check_crawler_access`, `check_rendering`, `check_technical`, `check_meta`, `check_structured_data`, `check_links`, `check_performance`, `check_content`, `check_entity` and `check_llms_txt`. Each tool returns a short summary; keep going without printing them one by one.

Then LOG-01 (bot errors), not for preview runs:

- the user points to access logs: call `analyze_logs` with `logs_path`. Local logs win over the cabinet's data;
- otherwise, if the config from step 1 has `bot_visits` (the cabinet collects bot visits from Cloudflare or CloudFront): call `analyze_logs` without `logs_path`. It reads the last 7 days of those visits from the cabinet;
- otherwise skip `analyze_logs`.

Mention its warnings in the summary in one line: `bot_visits_unavailable: …` (the cabinet's CDN data could not be read, LOG-01 is skipped) and `ip_ranges_missing: …` (some bots' published IP lists could not be loaded, their visits are not checked for spoofing).

## 4. Content of key pages

Pick up to 6 URLs from the sample: the home page of each language, then the first URL of the largest templates (articles, product and landing pages before others). Ask the `seo-geo-aeo:content-auditor` agent to review them; give it the `run_id`, the URLs and the report language. Save its answer as `.seo-audit/reports/<YYYY-MM-DD>-<run_id>.content.md`. The review does not change any score.

## 5. Report

Call `build_report` with the `run_id`.

## 6. Summary in the chat, in the report language

- the scores: SEO, GEO, AEO;
- the top 10 problems, one line each, with the page or the file;
- the quick wins;
- if `analyze_logs` answered `source` `cabinet`: one line "LOG-01 from <the CDN of `cdn.sources`> data for 7 days (`cdn.from`–`cdn.to`)"; with `source` `logs`, the log files were used, nothing to add;
- the paths to the report (`.md`, `.json`) and to the content review;
- content topics: call `get_content_gaps` with `limit` 3. If `topics` is not empty, say in one or two lines that AI answers leave the brand out on these topics (their `title`s) and offer `/seo-geo-aeo:content` (it takes the first topic itself, or the user names one). If it is empty or the tool answers a `note`, say nothing. The topics are not findings: they are not in the report and do not change a score.

Explain a check when the user asks or would otherwise be lost. Read the references only then:

- `references/recommendations.en.md` or `references/recommendations.uk.md`: what a check means, how to fix it, its cost and sources;
- `references/bots.md`: the bots of ACC-01 and ACC-02 and what blocking each one means;
- `references/scoring.md`: how the scores are computed.

## 7. Cabinet

Call `push_report` with the `run_id` (not for preview runs: they are never sent). Tell the user in one or two lines, by `saved`:

- `cabinet`: the report is in the RankAI cabinet. Show `url` as a link to the audit there. If `note` says queued reports were sent along, say how many.
- `queued`: the cabinet could not be reached. The report is saved in the repository and waits in `.seo-audit/outbox.json`; it goes by itself with the next audit (or `rankai-audit --push`). Nothing to do now.
- `local`: the report is saved in the repository only, and `note` says why. No cabinet token: say the cabinet is optional (`/plugin configure seo-geo-aeo@rankai`, the cabinet address and the project's token). The plan's audit limit is used up (402): the report was not sent; the owner of the organization can change the plan. The cabinet needs a newer report format (426): ask the user to update the plugin, with the link from `note` if there is one; the report was not sent.
- `memory`: there is no repository, so the report was not saved anywhere; say so.

An error from `push_report` (a token the cabinet rejects, a report it refuses) is not a failed audit: give the message in one line, and the paths from step 6 still hold.

## 8. Next step

If any finding is auto-fixable, offer `/seo-geo-aeo:fix`. It works on a separate git branch and only after the user confirms the list of changes.
