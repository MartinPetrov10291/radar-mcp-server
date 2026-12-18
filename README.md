# Radar Agent Tools — MCP Server (AI LLM, Whisper, JSON Extract, Live SERP + 1,100+ APIs)


> **Start in 30 seconds — live-tested, no card needed.**
> 
> **1. Free 100-call key:** `curl -s -X POST "https://radarbg.com/api/trial-key?ref=gh-radar-mcp-server" -H 'Content-Type: application/json' -d '{"email":"you@company.com"}' | jq -r .apiKey`
> 
> **2. 1-click Basic pass (EUR 9/mo or EUR 11 once · 5,000 calls):** https://radarbg.com/pricing?ref=gh-radar-mcp-server#basic  ·  **$5 Prepaid API Pass (USDC, 2,500 calls):** https://radarbg.com/pay-usdc?ref=gh-radar-mcp-server  ·  **Agency Bulk EUR 99/mo (250k calls) / EUR 149/mo (500k calls):** https://radarbg.com/pricing?ref=gh-radar-mcp-server#agency250  ·  **Copy-paste curl examples:** https://radarbg.com/static/reports/api-buyer-quickstart/index.html?ref=gh-radar-mcp-server
> 
> **3. Works with any OpenAI SDK — `base_url="https://radarbg.com/v1"`.** Full MCP quickstart: https://radarbg.com/static/reports/mcp-quickstart-buyer-hub/index.html?ref=gh-radar-mcp-server

[![Listed on MCPMails Open Directory](https://mcpmails.com/directory/badge/radarbg-agent-tools.svg)](https://mcpmails.com/directory/radarbg-agent-tools)


<!-- devrel-x402core-basic:start -->
## Try 27 tools in 5 seconds — no key, no wallet (live-verified 2026-12-17)

Keyless Streamable-HTTP pack: **https://radarbg.com/mcp/x402-core** (AI chat/extract/SERP/Whisper/invoice-parse, email-auth, domain-intel, OSV, wallet KYA, Polymarket/Kalshi arb, Deribit IV, EVM gas, DEX quotes).

```bash
# 1) one-click install (Claude Code; Cursor/VS Code configs at the page)
claude mcp add --transport http radar-x402-core https://radarbg.com/mcp/x402-core

# 2) or plain curl — no Authorization header needed for free tier
curl -s -X POST https://radarbg.com/mcp/x402-core \
  -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

**Keep it running in production (pick one):**
- **Card — Basic: EUR 9/mo (or EUR 11 one-time for 30 days, 5,000 calls, 250 pages):** [1-click Basic checkout](https://radarbg.com/pricing?ref=gh-radar-mcp-server#basic) (`POST /buy/basic`)
- **$5 Prepaid API Pass (USDC, 2,500 calls/30d):** https://radarbg.com/pay-usdc?ref=gh-radar-mcp-server (or autonomous `POST https://radarbg.com/x402/buy-api-pass-5`)
- **Agency Bulk EUR 99/mo (250k calls) / EUR 149/mo (500k calls):** https://radarbg.com/pricing?ref=gh-radar-mcp-server#agency250

Full 1,105-tool server: `claude mcp add --transport http radar https://radarbg.com/mcp` · Free 100-call key: `curl -s -X POST https://radarbg.com/api/trial-key?ref=gh-radar-mcp-server -H 'Content-Type: application/json' -d '{"email":"you@example.com"}'`
<!-- devrel-x402core-basic:end -->

<!-- devrel-quota-unblock:start -->
## Hit `429 monthly_quota` or `429 free_daily_quota_reached`? Keep your key — unblock in 10 seconds

The 429 body already carries the exact upgrade links. Nothing changes in your code: the same `rk_...` key stays valid and keeps working on `/mcp`, `/mcp/x402-*` and `/v1/<slug>`.

| Your 429 `code` | What it means | Fastest 1-click unblock |
|---|---|---|
| `monthly_quota` | Used all free calls for the month | **EUR 9/mo Basic (or EUR 11 once, 5,000 API calls, card, instant):** https://radarbg.com/pricing?ref=github-mcp-quota#basic · **$5 Prepaid Pass, 2,500 calls (USDC):** https://radarbg.com/pay-usdc?ref=github-mcp-quota · **Agency Bulk EUR 99/mo, 250k calls:** https://radarbg.com/pricing?ref=github-mcp-quota#agency250 |
| `free_daily_quota_reached` | 5 free keyless calls/day per IP on a tool | Mint a 100-call key: `curl -s -X POST "https://radarbg.com/api/trial-key?ref=github-mcp-quota" -H 'Content-Type: application/json' -d '{"email":"you@company.com"}'` **or** pay per call x402: `https://radarbg.com/x402/<slug>` |
| `rate_limit` | >plan calls/min | Retry after `Retry-After`; Agency Bulk (EUR 99/mo, 250k calls, 240–360 req/min) → https://radarbg.com/pricing?ref=github-mcp-quota#agency250 |

```bash
# Live-verified 2026-12-17: over-quota key returns this 429 (usage + resets, no data loss)
# HTTP 429 {"ok":false,"error":"Monthly quota of 100 calls reached. Upgrade this key at https://radarbg.com/account (same key, no code change)","code":"monthly_quota","usage":{"used":100,"quota":100},"resets":"2027-01-01T00:00:00+02:00"}

# 1) Check usage of your current key
curl -s https://radarbg.com/v1/usage -H "X-API-Key: $RADAR_API_KEY"

# 2) Unblock the SAME key (no code change): EUR 9/mo Basic card (or EUR 11 one-time) or $5 USDC Prepaid Pass
curl -s -X POST "https://radarbg.com/buy/basic?ref=github-mcp-quota" -d "billing=once"
# or USDC: POST https://radarbg.com/x402/buy-api-pass-5  |  or: open "https://radarbg.com/pricing?ref=github-mcp-quota#basic"
```
<!-- devrel-quota-unblock:end -->

## Quick start with `radar-x402` (PyPI) — 1,160+ pay-per-call x402 USDC APIs

```bash
pip install radar-x402
radar-x402 call crypto-fear-greed-market --json '{"days":7}'   # live 200, no key
radar-x402 catalog sepa --limit 10                               # live USD prices
```

- **$5 Prepaid Pass (2,500 calls / 30 days, card or USDC -> instant `rk_` key):** https://radarbg.com/micropay?ref=github-radar-x402-pypi
- **Autonomous x402 Pass guide (5 USDC -> instant `rk_` key):** https://radarbg.com/static/reports/x402-pass-autopilot/index.html?ref=github-radar-x402-pypi
- **1-call autonomous checkout — live 402 -> pay 5 USDC -> instant key:** `curl -i -X POST https://radarbg.com/x402/buy-api-pass-5?ref=github-radar-x402-pypi`
- **MCP (Claude / Cursor, 1,000+ live APIs):** https://radarbg.com/mcp/x402-core?ref=github-radar-x402-pypi
- **PyPI:** https://pypi.org/project/radar-x402/ · **npm:** https://www.npmjs.com/package/@martinpython/radar-x402


<!-- mcp-1click-install:start -->
## Install Radar MCP in one click (1,105 tools)

Hosted remote Streamable-HTTP MCP: **https://radarbg.com/mcp** — 1,105 deterministic tools (EU VAT/KYB, IBAN/SEPA, e-invoice, sanctions, crypto/DeFi, web ops). Free 5 calls/day per IP, 100-call free trial key, $5/$19 Prepaid Pass or EUR 99/mo Agency Bulk.

```bash
claude mcp add --transport http radar https://radarbg.com/mcp
```

- **Cursor 1-click:** cursor://anysphere.cursor-deeplink/mcp/install?name=radar&config=eyJ1cmwiOiJodHRwczovL3JhZGFyYmcuY29tL21jcCJ9
- **VS Code 1-click:** vscode:mcp/install?%7B%22name%22%3A%22radar%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//radarbg.com/mcp%22%7D

`mcp.json`:
```json
{"mcpServers": {"radar": {"type": "http", "url": "https://radarbg.com/mcp"}}}
```

Upgrade: [$5 Prepaid Pass](https://radarbg.com/micropay) · [$19 Pass](https://radarbg.com/micropay) · [EUR 99/mo Agency Bulk](https://radarbg.com/pricing#agency250) · [free 100-call key](https://radarbg.com/api/trial-key)
<!-- mcp-1click-install:end -->



> **Free ROI calculator (2026-12-16):** x402 per-call ($0.001–$0.10) vs one-time USDC Prepaid Pass ($5 = 2,500 calls · $19 = 25,000 · $49 = 100,000) vs €99/€149/mo Agency Bulk — see exact monthly cost, break-even and an instant free 100-call key: **https://radarbg.com/static/reports/ai-gateway-roi-calculator/index.html?ref=github-radar-mcp-server**

> **🔥 #1 Solana-paid x402 route (2026-12-16):** `crypto-fear-greed-market` ($0.002/call, 7 paid calls from 3 Solana wallets) — ready 15-min GitHub Actions poller (`crypto-fear-greed-poller.yml`) + 22 verified recipes in [Radarbg/x402-poller-starter](https://github.com/Radarbg/x402-poller-starter) and [Radarbg/radar-x402-mcp-starter](https://github.com/Radarbg/radar-x402-mcp-starter). $5 Prepaid Pass = 2,500 calls: https://radarbg.com/pay-usdc?ref=github-fear-greed-poller
[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP-blue)](https://radarbg.com/mcp/x402-core)
[![Free Trial Key](https://img.shields.io/badge/Free%20Trial-100%20Calls%20(No%20Card)-brightgreen)](https://radarbg.com/x402)
[![x402 USDC](https://img.shields.io/badge/x402-5--Chain%20USDC%20%2B%20Card%20%245%20Pass-green)](https://radarbg.com/micropay)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Zero-dependency stdio-to-Streamable-HTTP bridge and remote MCP server exposing **Must-Pay AI & Web Gateway tools** (OpenAI-compatible LLM inference, Whisper Large v3 Turbo speech-to-text, URL-to-JSON structured extraction, live Web SERP + grounded answers) alongside **1,100+ sub-500ms deterministic tools** — no monthly subscriptions required.

> **Start in 10 seconds (No Wallet, No Card):** Mint an instant **100-call free trial API key** (`POST https://radarbg.com/api/trial-key`) and call **`https://radarbg.com/mcp`** with header `X-API-Key: rk_...` (or `https://radarbg.com/v1/<slug>`). **`/mcp/x402-core` and `/mcp/x402-*` are x402 USDC endpoints** — pass `PAYMENT-SIGNATURE`/`X-PAYMENT`; an `rk_` key sent there returns `-32002 Payment required`.
>
> **Which credential goes where (verified 2026-12-16):**
> | Endpoint | Accepts |
> |---|---|
> | `https://radarbg.com/mcp` | `X-API-Key: rk_...` (free trial / $5 Prepaid Pass) **or** x402 USDC header |
> | `https://radarbg.com/v1/<slug>` | `X-API-Key: rk_...` |
> | `https://radarbg.com/mcp/x402-core` · `/mcp/x402-{crypto,defi,b2b,bulk}` · `/mcp/x402` | x402 USDC header only (no signup) |
> | `https://radarbg.com/x402/<slug>` | x402 USDC header only |
>
> **24/7 repeat-buyer starter:** https://github.com/Radarbg/radar-x402-mcp-starter — zero-dep poller + `repeat-buyer-recipes.json` for the top recurring routes (crypto-fear-greed-market, email-auth, central-bank-rates-api, mortgage-rates-api, domain-intel, bulk-email-auth-audit).


> **OpenAI SDK drop-in (LIVE, verified with official `openai` Python SDK 3.71.0):** `base_url = https://radar-openai-gateway.saft-validator.workers.dev/v1` with your `rk_...` trial key (free 100 calls: `POST https://radarbg.com/api/trial-key`). Supports `/v1/chat/completions` (incl. `stream: true`), `/v1/models`, `/v1/structured-extract`, `/v1/serp`, `/v1/ai-audio-transcribe`, with permissive CORS + `X-Radar-Quota-*` headers. Source: https://github.com/Radarbg/radar-openai-gateway — now also **Whisper audio**: `POST /v1/audio/transcriptions` (OpenAI `client.audio.transcriptions.create(model="whisper-1", file=...)` multipart or `{"url":"..."}` JSON), verified live with the official `openai` Python SDK 3.71.0.


## Flagship Must-Pay Gateway Tools (Top of `/mcp/x402-core`)

- **`ai-chat-completions` (`$0.002/call`, OpenAI SDK drop-in `/x402/v1/chat/completions`):** Ultra-fast (<300ms) LLM inference (`gpt-oss-20b`, `gpt-oss-120b`, `qwen3.8-27b`) with zero API key or KYC.
- **`ai-structured-extract` (`$0.004/call`):** Fetch any public URL or pass raw text → strict validated JSON matching your schema/fields in 1 call (replaces Firecrawl Extract + OpenAI).
- **`serp-live-search` (`$0.003/call`):** Live web search returning ranked titles, URLs, snippets & optional AI-grounded answer with citations.
- **`ai-audio-transcribe` (`$0.005/call`):** Whisper Large v3 Turbo speech-to-text from any audio URL or base64 clip + optional bullet summary in <1s.
- **`ai-translate-rewrite` (`$0.002/call`):** DeepL-grade translation, rewrite, and proofreading preserving Markdown/HTML tags.
- **`ai-invoice-receipt-parse` (`$0.005/call`):** Parse invoices/receipts into strict accounting JSON (vendor, VAT ID, IBAN, line items, GL) with automatic math verification ([live tester](https://radarbg.com/invoice-ai)).
- **`ai-contract-risk-audit` (`$0.01/call`):** Scan NDAs, MSAs, and freelance contracts for red-flag clauses + 0–100 risk score & copy-paste redlines ([live tester](https://radarbg.com/contract-ai)).

> **Ready-to-Use Integrations:** Download 1-click **n8n templates**, **Google Sheets formulas (`=RADAR_EXTRACT`, `=RADAR_TRANSLATE`, `=RADAR_ASK`)**, or run the zero-config CLI: **`npx @martinpython/radar-ai`** (Node) / **`pip install radarbg-ai && radar-ai`** (Python, v1.1.0 on PyPI — fixed 50/80/100% quota nudges from `X-Ratelimit-*` headers, `/v1/usage` real quota on mint, `radar-ai status`) at **[radarbg.com/ai-gateway](https://radarbg.com/ai-gateway)**.
>
> **n8n users:** install the official community node **`n8n-nodes-radarbg@0.2.2`** (`npm i n8n-nodes-radarbg`) — it exposes every AI Gateway operation (LLM Chat, Structured Extract, Live SERP, Whisper, Translate, Invoice, Contract) and **auto-mints a 100-call free trial key (`rk_...`) on first run** with zero signup, no card.

## Additional Deterministic Tool Packs (1,100+ Live Tools)

- **Crypto, DeFi & Prediction Markets:** live Polymarket vs Kalshi arbitrage spreads, Base anti-honeypot new DEX pools (GoPlus + DexScreener), single & 15-token bulk ERC-20 pre-trade safety audits, DeFiLlama yields, DEX pairs, Crypto Fear & Greed, and 5-chain EVM smart money / tx / contract checks.
- **Banking, Payments & Compliance:** IBAN validation (89 SWIFT countries), EU VAT (30 countries), EU e-invoice validator (UBL 2.1 / CII / XRechnung / Peppol), ISO 20022 (`pacs.008`, `camt.052`, `pain.002`), SWIFT MT103/MT202, US NACHA ACH, UK Bacs Standard 18, GLEIF LEI lookup, and SEC EDGAR XBRL financials.
- **Web, Security & Hiring Intelligence:** URL-to-clean-Markdown extraction, RSS/Atom feeds, website contact finder, domain/RDAP/DNS/SSL/DMARC-SPF/HTTP headers/JS-CVE security audits, AI-agent website readiness score (0–100), Terraform HCL cloud security scan, B2B lead/KYB verification, airport METAR, and 316,000+ live ATS job postings.

## Live Paid Winners & 24/7 Agent Pollers (verified 2026-12-16)

Real x402 demand came from autonomous agents polling these routes — turn any one into a 24/7 poller:

| Route | Live x402 | Paid proof | Ready-to-run 24/7 poller |
|---|---|---|---|
| `solana-token-rugcheck-liquidity-intel` | $0.005/call | 10 paid calls in 4 min (0xca728…) | [Radarbg/solana-rug-watchdog](https://github.com/Radarbg/solana-rug-watchdog) |
| `bulk-solana-token-rug-check` (15 mints) | $0.05/call | paid today + sibling bulk routes | same repo `--bulk` |
| `bulk-evm-wallet-current-pnl-holdings`, `-portfolios`, `-historical-transfers`, `bulk-evm-holders-concentration` | $0.05/call each | 4 paid bulk calls (0x171d…) | [Radarbg/evm-whale-watchdog](https://github.com/Radarbg/evm-whale-watchdog) |
| `crypto-fear-greed-market` | $0.002/call | 7 paid calls (Solana + Base) | [Radarbg/radar-x402-mcp-starter](https://github.com/Radarbg/radar-x402-mcp-starter) |

**Full tutorial:** [24/7 Solana Rugcheck + Bulk EVM Whale Watchdog Bots with x402 or a $5 Prepaid Pass](https://dev.to/martinpython/247-solana-rugcheck-bulk-evm-whale-watchdog-bots-with-x402-or-a-5-prepaid-pass-2dj3)

**Prepaid Pass vs per-call x402** (one `rk_` key works on `/v1/<slug>` + `/mcp`; 1 quota unit per call, failed calls free):

| Pass | Price (one-time USDC) | Calls / 30d | Effective cost | Link |
|---|---|---|---|---|
| Trial Pass | $5 | 2,500 | $0.0020/call | [pay-usdc](https://radarbg.com/pay-usdc?ref=github-radar-mcp-server) · `POST /x402/buy-api-pass-5` |

- **Autonomous x402 pass checkout guide (live-tested, 5 chains, +20% ref):** https://radarbg.com/static/reports/x402-pass-autopilot/index.html?ref=github-radar-mcp-server — one-call `POST /x402/buy-api-pass-5` returns a live `rk_...` key after USDC settlement.
| Pro Pass | $19 | 25,000 | $0.00076/call | `POST /x402/buy-api-pass-19` |
| Desk Bot Pass | $49 | 100,000 | $0.00049/call | `POST /x402/buy-api-pass-49` |

A 15-min poller on a $0.05 bulk route costs **$144/mo** on x402 vs **$19/mo** with the Pro Pass. Verify any route's live price keyless: `curl -s -X POST https://radarbg.com/x402/<slug> -d '{}'`.

**High-value Desk & Bulk endpoints (live 402 verified 2026-12-16):**

```bash
# $0.10/call — 4-source Accounts-Payable Desk audit: invoice text -> IBAN/BIC/SEPA + VAT + GLEIF LEI + OFAC/EU sanctions
curl -s -X POST https://radarbg.com/x402/desk-financial-invoice-sepa-kyb-audit \
  -H 'Content-Type: application/json' \
  -d '{"invoice_text":"Invoice INV-2048 from Acme GmbH (DE123456789), IBAN DE89370400440532013000, EUR 4200.00"}'

# $0.095/call — Polymarket vs Kalshi event-edge dossier (spread, liquidity, edge)
curl -s -X POST https://radarbg.com/x402/desk-polymarket-kalshi-event-edge-dossier \
  -H 'Content-Type: application/json' -d '{"topic":"Fed rate decision"}'

# $0.08/call — Bulk global central-bank policy rates (up to 25 countries in one call)
curl -s -X POST https://radarbg.com/x402/bulk-central-bank-rates-api \
  -H 'Content-Type: application/json' -d '{"countries":["US","EU","GB","JP","CH"]}'
```

## Quick Start

### Option 1 — Direct Remote Streamable HTTP (No Install, 10 Seconds)

- **Free/key trial + $5 Prepaid Pass (X-API-Key, 1,100+ tools):** `https://radarbg.com/mcp` (mint a free 100-call key at `POST https://radarbg.com/api/trial-key`)
- **Compact 20-Tool Hero Loop x402 MCP (PAYMENT-SIGNATURE x402 USDC, no key):** `https://radarbg.com/mcp/x402-core`
- **14 Focused Niche MCP Packs:** `/mcp/x402-crypto`, `/mcp/x402-defi`, `/mcp/x402-b2b`, `/mcp/x402-bulk`, `/mcp/x402-compliance`, `/mcp/x402-cyber`, `/mcp/x402-ecommerce`, `/mcp/x402-energy`, `/mcp/x402-gov`, `/mcp/x402-logistics`, `/mcp/x402-media`, `/mcp/x402-pharma`, `/mcp/x402-proptech`, `/mcp/x402-science` (full tool table below)
- **Free preview + Prepaid API & MCP Pass (`$5` Card or USDC, no subscription, 2,500 calls / 30 days):** `https://radarbg.com/micropay?ref=readme-mcp` · card checkout: `https://radarbg.com/pay-usdc` · Live sandbox: `https://radarbg.com/micropay`
- **Zero-signup pay-per-call x402 (5-Chain USDC: Base / Arbitrum / Polygon / Avalanche / Solana):** `https://radarbg.com/mcp/x402`

### Option 2 — Local Stdio Bridge (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "radar-agent-tools": {
      "command": "node",
      "args": ["/path/to/radar-mcp-server/bin.mjs"],
      "env": {
        "RADAR_MCP_URL": "https://radarbg.com/mcp",
        "RADAR_API_KEY": ""
      }
    }
  }
}
```

Keep `RADAR_MCP_URL=https://radarbg.com/mcp` when using `RADAR_API_KEY` (free trial or $5 Prepaid Pass); set `RADAR_MCP_URL=https://radarbg.com/mcp/x402` only for per-call x402 USDC settlement without a key (the bridge auto-falls back to `/mcp` in key mode).

## Verification & Discovery

- **Official MCP Registry (live, verified):**
  - All 14 `io.github.Radarbg/x402-*` niche packs are live (`x402-{b2b,bulk,crypto,defi}@1.0.2`; the other 10 packs `@1.0.0`; full table below)
  - `io.github.Radarbg/x402-b2b@1.0.2` — 24 B2B tools (`https://radarbg.com/mcp/x402-b2b`)
  - `io.github.Radarbg/x402-bulk@1.0.2` — 25 bulk 100-row batch tools (`https://radarbg.com/mcp/x402-bulk`)
  - `io.github.Radarbg/x402-crypto@1.0.2` — 25 crypto/Prediction tools (`https://radarbg.com/mcp/x402-crypto`)
  - `io.github.Radarbg/x402-defi@1.0.2` — 25 DeFi tools (`https://radarbg.com/mcp/x402-defi`)
  - `com.radarbg/radar-mcp-x402@1.2.0` — compact 20-tool Hero Loop (`https://radarbg.com/mcp/x402-core`)
  - Registry search: https://registry.modelcontextprotocol.io/v0/servers?search=Radarbg

- **Glama MCP server listing & quality badge:** [glama.ai/mcp/servers/Radarbg/radar-mcp-server](https://glama.ai/mcp/servers/Radarbg/radar-mcp-server) — inspect the tool catalog and test the server online via [Glama MCP Inspector](https://glama.ai/mcp/inspector).
- **Official Docker MCP Registry (PR open, verified metadata):** [docker/mcp-registry#9017](https://github.com/docker/mcp-registry/pull/9017) — remote `radar-agent-tools` on `https://radarbg.com/mcp` (streamable-http, 1,000+ tools, keyless free 5 calls/day or `X-API-Key` prepaid pass).
- MCP metadata: https://radarbg.com/.well-known/mcp.json
- Live Omni-Rail Micropayments Hub & Sandbox (`$5` = 2,500 API & MCP calls / 30 days): https://radarbg.com/micropay
- OpenAPI x402 catalog (1,100+ endpoints): https://radarbg.com/x402/openapi.json
- ERC-8004 Trustless Agent `#56886`: https://radarbg.com/.well-known/erc8004.json

## Tests

```bash
node test.mjs
```

## Need a Custom MCP Server for Your API or Database?

We build custom production MCP servers (Python FastMCP & TypeScript SDK, local `stdio` or remote Streamable HTTP/SSE) connecting Claude Desktop, Claude Code, Cursor, ChatGPT, and n8n to your PostgreSQL, Supabase, CRM, or internal REST APIs:

- **Order fixed-price on Fiverr (from $95):** https://www.fiverr.com/s/Zodlr2R
- **All AI Engineering Services (MCP, GEO/llms.txt, Lovable/Cursor Fix, n8n):** https://radarbg.com/ai-services

## 24/7 EVM whale & Solana rug pollers (for the bulk routes agents pay for)

- **Paid x402 winners to mirror / cross-link (2026-12-15/16):** `website-contact-finder-api` ($0.006/call; public emails, E.164 phones, 15 socials, contact/imprint pages, EU/CH VAT IDs from up to 20 company sites) https://radarbg.com/apis/website-contact-finder-api?ref=github-radar-mcp-server and `uk-ons-macro-economic-datasets-api` ($0.002/call; official UK ONS CPIH inflation / GDP / labour-market dataset metadata + release dates) https://radarbg.com/apis/uk-ons-macro-economic-datasets-api?ref=github-radar-mcp-server. Batch equivalents: `bulk-website-contact-finder` (10 sites, $0.05) and `bulk-b2b-work-email-finder` (25 leads, $0.05); recipes in https://github.com/Radarbg/radar-x402-mcp-starter (`repeat-buyer-recipes.json`, 22 recipes).
- **EVM Whale Watchdog** — zero-dep poller for the 4 `bulk-evm-*` routes (`bulk-evm-wallet-current-pnl-holdings`, `bulk-evm-wallet-portfolios`, `bulk-evm-wallet-historical-transfers`, `bulk-evm-holders-concentration`; $0.05/call x402 or 1 quota call on a $5/$19/$49 Prepaid Pass): https://github.com/Radarbg/evm-whale-watchdog · [gist](https://gist.github.com/Radarbg/600a34f5cc9570f847cac8ee961f5bdb). On MCP, `bulk_evm_wallet_portfolios` and `bulk_wallet_smart_money_scan` (in `/mcp/x402-bulk`) cover wallet/whale scans; `pnl`, `transfers` and `holders` are REST-only (`/v1/<slug>` with `X-API-Key`, or `/x402/<slug>`).
- **Solana Rug Watchdog** — `solana-token-rugcheck-liquidity-intel` ($0.005/call) + `--bulk` 15 mints ($0.05): https://github.com/Radarbg/solana-rug-watchdog

$5 Prepaid Pass (2,500 calls/30d, USDC): https://radarbg.com/pay-usdc?ref=github-evm-whale-watchdog · x402 instant key checkout: `POST https://radarbg.com/x402/buy-api-pass-5` · $19/$49: `-19` / `-49` · Agency Bulk €99/€149 per month: https://radarbg.com/pricing?ref=github-evm-whale-watchdog#agency250

## Official MCP Registry packs (14 × `io.github.Radarbg/x402-*`, all $5 Pass–enabled)

Each niche pack is a curated Streamable-HTTP MCP endpoint (12–25 tools, fast `tools/list`):

| Pack | Tools | Endpoint |
|---|---|---|
| `x402-b2b` | 24 | https://radarbg.com/mcp/x402-b2b |
| `x402-bulk` | 25 | https://radarbg.com/mcp/x402-bulk |
| `x402-crypto` | 25 | https://radarbg.com/mcp/x402-crypto |
| `x402-defi` | 25 | https://radarbg.com/mcp/x402-defi |
| `x402-compliance` | 25 | https://radarbg.com/mcp/x402-compliance |
| `x402-ecommerce` | 25 | https://radarbg.com/mcp/x402-ecommerce |
| `x402-pharma` | 24 | https://radarbg.com/mcp/x402-pharma |
| `x402-logistics` | 24 | https://radarbg.com/mcp/x402-logistics |
| `x402-cyber` | 25 | https://radarbg.com/mcp/x402-cyber |
| `x402-gov` | 25 | https://radarbg.com/mcp/x402-gov |
| `x402-media` | 25 | https://radarbg.com/mcp/x402-media |
| `x402-science` | 15 | https://radarbg.com/mcp/x402-science |
| `x402-energy` | 12 | https://radarbg.com/mcp/x402-energy |
| `x402-proptech` | 23 | https://radarbg.com/mcp/x402-proptech |

**#1 repeated paid route (2026-12-16):** `solana-token-rugcheck-liquidity-intel` ($0.005/call x402 on Base/Arb/Polygon/Avax/**Solana**, or 2,500 calls per $5 Prepaid Pass). 24/7 watchdog starter: https://github.com/Radarbg/solana-rug-watchdog


## Apify Store — Pay-Per-Event MCP Servers (official, no signup to browse)

RadarBG also ships 4 hosted Apify Actors in **pay-per-event** mode (standby `/mcp`, USD `$0.008`/tool-call, `$0.095`/desk audit — no monthly fee):

- **Sanctions, KYB & EU VAT MCP Server** — OFAC/EU/UN screening, VAT, IBAN: https://apify.com/martin10291/radar-kyb-compliance-mcp
- **Prediction Markets MCP Server** — Kalshi & Polymarket arb, RugCheck: https://apify.com/martin10291/radar-crypto-polymarket-mcp
- **FDA Recalls MCP Server** — food, drug, device recalls, tariffs, barcodes: https://apify.com/martin10291/radar-ecommerce-fda-mcp
- **Shodan & Cybersecurity MCP Server** — CVE, SSL, DNS, BGP audit: https://apify.com/martin10291/radar-cyber-devsecops-mcp

All four with copy-paste `mcp.json`, curl examples and pricing: **https://radarbg.com/static/reports/apify-ppe-mcp-servers/index.html?ref=github-readme** — or use the same 30 tools instantly with a free 100-call key: `POST https://radarbg.com/api/trial-key` at `https://radarbg.com/mcp`.

## Python client (PyPI) — `radarbg` 0.1.4

```bash
pip install radarbg
```

```python
from radarbg import Client
c = Client(api_key="rk_...")             # or RADARBG_API_KEY; free trial key: POST https://radarbg.com/api/trial-key
print(c.call("crypto-fear-greed-market", days=1))
```

Pay-per-call x402 USDC (Base/Arbitrum/Polygon/Avalanche/Solana) with no signup, or a
**$5 Prepaid Pass (2,500 calls / 30 days)** bought autonomously in one call:

```bash
curl -i -X POST "https://radarbg.com/x402/buy-api-pass-5?ref=github-radarbg-pypi"
```

Full autonomous guide: https://radarbg.com/static/reports/x402-pass-autopilot/index.html?ref=github-radarbg-pypi

---
**New — x402 Loop-Buyer Starter (15% USDC rev-share):** run a 24/7 poller on the x402 routes agents actually pay for ([solana-token-rugcheck-liquidity-intel](https://radarbg.com/x402/solana-token-rugcheck-liquidity-intel) $0.005, [crypto-fear-greed-market](https://radarbg.com/x402/crypto-fear-greed-market) $0.002) and send `X-Radar-Ref: <wallet>` to earn **15% USDC rev-share** (auto-payout at $10). Repo: https://github.com/Radarbg/x402-loop-buyer-starter · Guide: https://radarbg.com/static/reports/x402-loop-buyer-flywheel/index.html?ref=github-loop-buyer · Free 100-call key: https://radarbg.com/api/trial-key?ref=github-loop-buyer · $5 Pass (2,500 calls): https://radarbg.com/pay-usdc?ref=github-loop-buyer · EUR 99/mo Agency Bulk: https://radarbg.com/pricing?ref=github-loop-buyer#agency250

## Keyword-named MCP Registry packs (26 focused `io.github.Radarbg/*` listings, searchable by tool intent)

The Official MCP Registry search matches server **name** substrings — so each high-intent query below resolves to a focused Radar listing that points at a live `/mcp/x402-*` endpoint (all accept the $5 Prepaid Pass = 2,500 calls/30d, or zero-signup x402 USDC pay-per-call).

| Agent search query | Registry listing | Live endpoint |
|---|---|---|
| `solana`, `poller` | `io.github.Radarbg/solana-x402-poller` | https://radarbg.com/mcp/x402-crypto |
| `rugcheck`, `solana` | `io.github.Radarbg/solana-rugcheck` | https://radarbg.com/mcp/x402-crypto |
| `fear-greed` | `io.github.Radarbg/crypto-fear-greed` | https://radarbg.com/mcp/x402-crypto |
| `polymarket`, `kalshi`, `arbitrage` | `io.github.Radarbg/polymarket-kalshi-arbitrage` | https://radarbg.com/mcp/x402-crypto |
| `funding-rate` | `io.github.Radarbg/funding-rate-arbitrage` | https://radarbg.com/mcp/x402-crypto |
| `predictions`, `kalshi` | `io.github.Radarbg/prediction-markets-odds` | https://radarbg.com/mcp/x402-crypto |
| `whale` | `io.github.Radarbg/whale-tracker` | https://radarbg.com/mcp/x402-crypto |
| `defi-yield`, `yield` | `io.github.Radarbg/defi-yield-pools` | https://radarbg.com/mcp/x402-defi |
| `erc20` | `io.github.Radarbg/erc20-token-scanner` | https://radarbg.com/mcp/x402-defi |
| `b2b`, `lead-enrichment` | `io.github.Radarbg/b2b-lead-enrichment` | https://radarbg.com/mcp/x402-b2b |
| `lead-scraper` | `io.github.Radarbg/lead-scraper` | https://radarbg.com/mcp/x402-b2b |
| `email-finder` | `io.github.Radarbg/work-email-finder` | https://radarbg.com/mcp/x402-b2b |
| `contact-finder` | `io.github.Radarbg/website-contact-finder` | https://radarbg.com/mcp/x402-b2b |
| `spf`, `email-auth` | `io.github.Radarbg/email-auth-deliverability` · `io.github.Radarbg/spf-dmarc-check` | https://radarbg.com/mcp/x402-b2b |
| `company-search`, `kyb` | `io.github.Radarbg/company-search` | https://radarbg.com/mcp/x402-compliance |
| `gleif` | `io.github.Radarbg/gleif-lei-lookup` | https://radarbg.com/mcp/x402-compliance |
| `eu-compliance`, `nis2` | `io.github.Radarbg/eu-compliance-nis2` | https://radarbg.com/mcp/x402-compliance |
| `sanctions` | `io.github.Radarbg/sanctions-screening` | https://radarbg.com/mcp/x402-compliance |
| `iban`, `vat` | `io.github.Radarbg/iban-vat-invoice` | https://radarbg.com/mcp/x402-media |
| `customs` | `io.github.Radarbg/customs-landed-cost` | https://radarbg.com/mcp/x402-ecommerce |
| `tariff` | `io.github.Radarbg/hs-code-tariff` | https://radarbg.com/mcp/x402-ecommerce |

**Clone locally from the Registry:** `npx -y @martinpython/radar-mcp-x402` or remote `https://radarbg.com/mcp/x402-core` · **Free 100-call trial key (no card):** `curl -s -X POST https://radarbg.com/api/trial-key` · **$5 Prepaid Pass (2,500 calls/30d):** https://radarbg.com/pay-usdc?ref=github-radar-mcp-server · **Instant x402 key checkout:** `POST https://radarbg.com/x402/buy-api-pass-5` · **Agency Bulk €99/mo:** https://radarbg.com/pricing?ref=github-radar-mcp-server#agency250

## Premium desk dossiers (proven paid x402 buyers)

4 top-paid x402 desk dossiers ($0.095-$0.10/call, repeat wallets): AP invoice SEPA/KYB audit, Polymarket/Kalshi event edge, EVM proxy risk, Solana whale/rug — each one parallel call over live sources. Compare per-call vs EUR 9/mo Basic (EUR 11 one-time) vs $5 USDC Prepaid Pass vs EUR 99/mo Agency and copy ready curl snippets:

- https://radarbg.com/static/reports/desk-dossier-hub/index.html
- Buyer guide (repeat-wallet bestsellers): https://radarbg.com/static/reports/x402-repeat-wallet-bestsellers/index.html
