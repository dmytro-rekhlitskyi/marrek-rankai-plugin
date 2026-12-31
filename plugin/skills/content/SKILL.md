---
name: content
description: Prepares a brief and a draft page for a topic people ask AI assistants about — answer-first structure, facts with sources, markup, internal links — in the project's own format and language, on a separate git branch, without duplicating existing pages. Use when the user wants content that AI answers and search can cite.
argument-hint: "<topic>"
allowed-tools: mcp__plugin_seo-geo-aeo_audit__get_project_config, mcp__plugin_seo-geo-aeo_audit__get_content_gaps, mcp__plugin_seo-geo-aeo_audit__detect_project, mcp__plugin_seo-geo-aeo_audit__list_routes, mcp__plugin_seo-geo-aeo_audit__serve_static, mcp__plugin_seo-geo-aeo_audit__check_content, mcp__plugin_seo-geo-aeo_audit__get_page, mcp__plugin_seo-geo-aeo_audit__check_draft_duplicates, mcp__plugin_seo-geo-aeo_audit__push_content, Read, Write, Edit, Glob, Grep, Agent, Bash(git status *), Bash(git branch *), Bash(git switch *), Bash(git checkout -b *), Bash(git add *), Bash(git commit *), Bash(git diff *), Bash(git log *)
---

# RankAI content

You prepare content a person approves and publishes: a brief, then, after the user confirms, a draft page. Talk to the user in the report language (`config.project.report_language`); write the draft in the site's language for its audience.

## Never

- More than 5 new pages in one run, or a page for every variant of a query (scaled content abuse). Refuse a 6th and explain why.
- Facts without a source: every claim comes from the client's site or from a source with a link; anything else is marked "verify" in the draft.
- Hidden text, pages only for bots, or markup that says what the page does not show.
- Publishing: drafts are marked as drafts for review; only a person publishes. No `git push`, `merge`, `rebase` or force options.
- Run every command from the repository root, and git as plain `git …` without `-C`: the pre-approved commands (`git status`, `git checkout -b`, `git add`, `git commit`, …) only match that form.

## 1. Topic and pages of the site

If the user names a topic, use it. Otherwise call `get_content_gaps` and take the first topic (the highest priority): its `title`, `lang`, `prompts`, `fanout_queries`, `cited_sources` and `covered_by`. Tell the user which topic you took and why (the prompts where AI answers leave the brand out). If `topics` is empty, say there is no GEO data in the cabinet yet (or no cabinet token, see `note`) and ask the user for a topic. Settings: `get_project_config` with `repo_path`. Then `list_routes` with `repo_path` (the live site, or `preview_url` for a local build) and `check_content` with the `run_id`, so the site's pages are crawled and comparable.

## 2. Brief

Ask the `seo-geo-aeo:content-briefer` agent for a brief, giving it the topic, the `run_id`, the site's language for the page and the project's brand name, and, for a topic from `get_content_gaps`, its `prompts`, `fanout_queries` and `cited_sources` (with `covered_by`, the page that may need an update instead of a new one). Save its brief as `.seo-audit/content/<YYYY-MM-DD>-<slug>/brief.md` and show it to the user: the intent, the questions, the required facts with sources, the answer-first outline, the markup, the internal links, and the decision "update <page>" or "new page" with its reason.

## 3. Confirm

Ask the user to confirm the brief, or what to change. Nothing is written into the project before an explicit yes.

## 4. Draft

- `git status --porcelain` must be clean apart from `.seo-audit/`; create `rankai/content-<YYYY-MM-DD>` with `git checkout -b` (or switch to it if this run made it).
- Find how the project keeps content (`detect_project`, then the files of existing pages of the same kind): Markdown or MDX files, a CMS export, or content in code (for example a posts module with one file per article). Write the draft in that same format and place, in the site's language, following the brief.
- Mark it as a draft: a `draft: true` field, an unpublished status, or a comment at the top saying "draft for review — not published" / "чернетка на погодження — не опубліковано", whichever the format allows.
- "Update <page>": edit that page's source instead of creating a new one.
- Before committing, check every internal link you added with `get_page` and the `run_id`: one that does not come back with status 200 is removed or replaced, also when the brief or the source files suggest it.

## 5. Duplicates

Before committing, call `check_draft_duplicates` with the `run_id`, the draft's file path and its language. A draft with `duplicate: true` is not committed: tell the user which page it repeats and propose updating that page instead. Then `git add` the draft and `git commit -m "content: <topic> (draft)"`.

## 6. Result

Add the brief and the draft (files, commit) to `.seo-audit/content/index.md` (create it if needed) and tell the user what to review and that publishing is theirs. Do not push or merge.

Then call `push_content` with `repo_path` and one item per brief or draft of this run, so the cabinet's Content screen shows them:

- `client_key`: `<run_id>:<slug>`, the `run_id` of step 1 and the `<slug>` of the brief's folder; the same key for the brief and for its draft, so the draft replaces the brief;
- `title`, `lang` (the page's language), `topic_id` (the `id` from `get_content_gaps`, when the topic came from there), `prompts` (the topic's prompts), `fanout` (its sub-queries: the `fanout_queries` and those the brief adds);
- `status`: `draft` when the draft is committed, otherwise `brief` (the user stopped after the brief);
- `branch` (from `git branch --show-current`), `commit` (from `git log -1 --format=%H`, only for a committed draft) and `files`: the brief and the draft, paths from the repository root.

`pushed` is the number of entries the cabinet took. Without a cabinet token `push_content` says a token is needed and sends nothing: tell the user in one line, the work is saved in the repository anyway. An error (a token the cabinet rejects) is not a failed run: give the message in one line.
