---
name: fix
description: Fixes the free, code-level SEO, GEO and AEO problems the RankAI audit finds — robots.txt rules for AI bots, titles and descriptions, canonical, hreflang, the sitemap, JSON-LD, dates — on a separate git branch, only after the user confirms the list, and checks every fix on a local build. Use after /seo-geo-aeo:audit or when the user asks to fix SEO or AI-search problems in the code.
argument-hint: "[check ids, e.g. ACC-01 TEC-03]"
allowed-tools: mcp__plugin_seo-geo-aeo_audit__get_project_config, mcp__plugin_seo-geo-aeo_audit__detect_project, mcp__plugin_seo-geo-aeo_audit__list_routes, mcp__plugin_seo-geo-aeo_audit__serve_static, mcp__plugin_seo-geo-aeo_audit__plan_fixes, mcp__plugin_seo-geo-aeo_audit__check_crawler_access, mcp__plugin_seo-geo-aeo_audit__check_technical, mcp__plugin_seo-geo-aeo_audit__check_meta, mcp__plugin_seo-geo-aeo_audit__check_structured_data, mcp__plugin_seo-geo-aeo_audit__check_content, mcp__plugin_seo-geo-aeo_audit__check_entity, mcp__plugin_seo-geo-aeo_audit__check_links, mcp__plugin_seo-geo-aeo_audit__check_llms_txt, mcp__plugin_seo-geo-aeo_audit__build_report, mcp__plugin_seo-geo-aeo_audit__get_page, mcp__plugin_seo-geo-aeo_audit__push_fixes, Read, Edit, Write, Glob, Grep, Agent, Bash(git status *), Bash(git branch *), Bash(git checkout -b *), Bash(git switch *), Bash(git add *), Bash(git commit *), Bash(git restore *), Bash(git diff *), Bash(git log *), Bash(npm ci *), Bash(npm install *), Bash(npm run *), Bash(npx nuxt *), Bash(npx next *), Bash(node *)
---

# RankAI fix

You fix what the RankAI audit found, in the project's code, the way a careful developer would: on a separate branch, only what the user confirmed, and each fix proven by the same check on a local build. Talk to the user in the report language (`config.project.report_language`).

## Never

- Hidden text, cloaking (different content for bots and people), mass-generated pages, or markup that says what the page does not show. Refuse such requests, even when the user asks, and say why.
- `git push`, `merge`, `rebase`, `reset --hard` or any force option. The branch stays local; the user decides what to do with it.
- Touching `.env*` files, keys or secrets, or writing them into code.
- Changing anything before the user confirms the list (step 4).
- Run every command from the repository root, and git as plain `git …` without `-C`: the pre-approved commands (`git status`, `git checkout -b`, `git add`, `git commit`, …) only match that form.

## 1. Before you start

- Settings: `get_project_config` with `repo_path` (the repository root).
- `git status --porcelain` must be empty, apart from `.seo-audit/`. Otherwise stop: tell the user which files are changed and that `fix` needs a clean working tree.
- If the current branch is `main` or `master`, create `rankai/fix-<YYYY-MM-DD>` with `git checkout -b`. On any other branch, ask whether to work on it or on a new `rankai/fix-<YYYY-MM-DD>`.
- `detect_project` with `repo_path`: the framework decides the recipe, `references/recipes/<framework>.md` (`static`, `nuxt`, `nextjs`, `astro`, `sveltekit`, `remix`, `wordpress`). Read it now. For WordPress the recipe is a plan only: list the changes, edit nothing.

## 2. Audit "before" on a local build

Build and start the site as the recipe's `build-and-preview` section says (a static folder: `serve_static`). Then call `list_routes` with `repo_path` and `preview_url` = the local address, and run the check tools (`check_crawler_access`, `check_technical`, `check_meta`, `check_structured_data`, `check_content`, `check_entity`). Keep this `run_id`: it is the "before".

Plans are made from this local run, never from an audit of the live site: the live site can be behind or ahead of the code, and before and after must be the same build. If the user's last audit of the live site found something this run does not, say so in one line.

## 3. Plan

- `plan_fixes` with the "before" `run_id` (and `checks` when the user named some).
- Give its result, the recipe path and the `run_id` to the `seo-geo-aeo:fix-planner` agent. It reads the code and returns the plan by check: files, exact changes, build commands, risks.
- `exact` targets are the content to put in place, as given. `constraints` targets are text you write within the rules (titles, descriptions) from the page facts. `decision` targets are questions: ask the user, one question per decision, with its options.
- List `plan_only` checks separately: what a person has to do (SSR, CDN, content). Do nothing about them.

## 4. Confirm

Show the plan grouped by check: for each group, the files and a one-line summary of each change, and the decisions with the user's answers. Ask the user to confirm all groups or name the ones to skip. Without an explicit yes, change nothing.

## 5. Fix group by group

For each confirmed group (one check):

1. Make the changes.
2. Rebuild and restart the local build if the recipe says so.
3. `list_routes` with `preview_url` and `base_run_id` = the "before" run, then the check tool of this group.
4. The group passes when the planned findings are gone and the check has no new findings. Then `git add` the changed files and `git commit -m "fix(seo): <ID> <what was done>"`.
5. If it does not pass, look at the new findings, correct and check again. After two failed attempts, `git restore` the group's files, move it to "plan only" and explain what went wrong.

## 6. Result

Run all checks once more on the local build (`list_routes` with `preview_url` and `base_run_id`, every check tool, `build_report`). Show a table "before → after" by check, the commits, and how to look at the branch (`git log --oneline main..`, `git diff main`). Stop the local server. Do not push or merge.

## 7. Cabinet

Tell the RankAI cabinet what the branch fixed. Each group is one commit, so call `push_fixes` once per commit of step 5, with `repo_path`, `branch` = the fix branch, `commit` = that commit's full hash (`git log --format=%H main..` lists them) and `fixes` = its group:

- `check_id`: the group's check;
- `fingerprints`: the fingerprints `plan_fixes` gave for the group (the "before" run reads the local build with the live site's addresses, so they are the fingerprints of the same findings in the production audit);
- `files`: the files the commit changed;
- `recheck`: `pass` when the group passed and still passes in step 6, `fail` when its findings came back in step 6, `not_run` when its check could not run on the local build.

Groups moved to "plan only" are not sent; with no commits, skip this step. Then tell the user in one line. `sent: true`: the cabinet shows these findings as fixed in the branch until the next audit of the live site confirms them. `sent: false` (no cabinet token, or no audit of the live site sent from this repository yet): give the `reason`; the fixes stay in the branch and nothing else is needed.
