<!-- Generated from packages/core-checks/src/bots.ts. Do not edit by hand. -->

# Bot matrix (ACC-01, ACC-02, ACC-03, LOG-01)

ACC-01/02/03 probe the first eight bots. LOG-01 recognises all of them in access logs and CDN data; a visit from an IP
outside the owner's published list is a spoofed user agent and is left out of the error share.

| Bot | robots.txt token | Owner | Kind | Checks | Published IPs | What blocking it means |
| --- | --- | --- | --- | --- | --- | --- |
| Googlebot | `Googlebot` | Google | search | ACC-01/02/03, LOG-01 | yes | Classic search engine. Blocking it removes the pages from its search results. |
| Bingbot | `Bingbot` | Microsoft | search | ACC-01/02/03, LOG-01 | yes | Classic search engine. Blocking it removes the pages from its search results. |
| OAI-SearchBot | `OAI-SearchBot` | OpenAI | ai-search | ACC-01/02/03, LOG-01 | yes | Fetches pages for AI answers (ChatGPT search, Claude, Perplexity). Blocking it keeps the site out of those answers. |
| Claude-SearchBot | `Claude-SearchBot` | Anthropic | ai-search | ACC-01/02/03, LOG-01 | yes | Fetches pages for AI answers (ChatGPT search, Claude, Perplexity). Blocking it keeps the site out of those answers. |
| PerplexityBot | `PerplexityBot` | Perplexity | ai-search | ACC-01/02/03, LOG-01 | yes | Fetches pages for AI answers (ChatGPT search, Claude, Perplexity). Blocking it keeps the site out of those answers. |
| GPTBot | `GPTBot` | OpenAI | ai-training | ACC-01/02/03, LOG-01 | yes | Training crawler. Blocking it is the site owner's choice: the audit records it as data, never as a finding. |
| ClaudeBot | `ClaudeBot` | Anthropic | ai-training | ACC-01/02/03, LOG-01 | yes | Training crawler. Blocking it is the site owner's choice: the audit records it as data, never as a finding. |
| ChatGPT-User | `ChatGPT-User` | OpenAI | ai-user | ACC-01/02/03, LOG-01 | yes | Fetches a page when a person asks for it in a chat. Blocking it breaks links people share with the assistant. |
| Claude-User | `Claude-User` | Anthropic | ai-user | LOG-01 | yes | Fetches a page when a person asks for it in a chat. Blocking it breaks links people share with the assistant. |
| Perplexity-User | `Perplexity-User` | Perplexity | ai-user | LOG-01 | yes | Fetches a page when a person asks for it in a chat. Blocking it breaks links people share with the assistant. |
| Applebot | `Applebot` | Apple | search | LOG-01 | yes | Classic search engine. Blocking it removes the pages from its search results. |
| DuckAssistBot | `DuckAssistBot` | DuckDuckGo | ai-search | LOG-01 | yes | Fetches pages for AI answers (ChatGPT search, Claude, Perplexity). Blocking it keeps the site out of those answers. |
| MistralAI-User | `MistralAI-User` | Mistral | ai-user | LOG-01 | yes | Fetches a page when a person asks for it in a chat. Blocking it breaks links people share with the assistant. |
| Meta-ExternalAgent | `Meta-ExternalAgent` | Meta | ai-training | LOG-01 | no list | Training crawler. Blocking it is the site owner's choice: the audit records it as data, never as a finding. |
| Bytespider | `Bytespider` | ByteDance | ai-training | LOG-01 | no list | Training crawler. Blocking it is the site owner's choice: the audit records it as data, never as a finding. |
| CCBot | `CCBot` | Common Crawl | ai-training | LOG-01 | no list | Training crawler. Blocking it is the site owner's choice: the audit records it as data, never as a finding. |
| Amazonbot | `Amazonbot` | Amazon | ai-training | LOG-01 | no list | Training crawler. Blocking it is the site owner's choice: the audit records it as data, never as a finding. |

## Where LOG-01 gets its visits

- **Access logs** (`analyze_logs` with `logs_path`): the plugin checks each bot IP against the published lists, which
  it keeps for 24 hours in its data folder. A list that cannot be loaded keeps its last copy for 7 days; without one,
  the bot's visits stay unverified (warning `ip_ranges_missing`). IPs are never written to the report.
- **The cabinet's CDN data** (`analyze_logs` without `logs_path`, when the project config has `bot_visits`): the bot
  visits of the last 7 whole UTC days that the RankAI cabinet collects from Cloudflare or CloudFront, already checked
  by IP there. The cabinet keeps the 20 failing paths with the most errors per bot and folds the rest into `(other)`.
  Cloudflare samples its data, so the counts are estimates.

With the same verified visits both give the same result. When the user points to logs, they win over the cabinet's data.
