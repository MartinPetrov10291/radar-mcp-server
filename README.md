# Radar Agent Tools — MCP Server (876+ Deterministic APIs & Compact 20-Tool Core)

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP-blue)](https://radarbg.com/mcp/x402-core)
[![x402 USDC](https://img.shields.io/badge/x402-5--Chain%20USDC%20%2B%20Card%20%245%20Pass-green)](https://radarbg.com/micropay)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Zero-dependency stdio-to-Streamable-HTTP bridge and remote MCP server exposing **876+ sub-500ms deterministic tools** across **10 niches** from official open and on-chain sources — no LLM hallucinations, pure decision-ready JSON.

> **Tip for Claude Desktop / Cursor / Windsurf:** Connect to **`https://radarbg.com/mcp/x402-core`** (20 curated Hero Loop tools) or a focused Niche Pack (`/mcp/x402-crypto`, `/mcp/x402-defi`, `/mcp/x402-b2b`, `/mcp/x402-compliance`, `/mcp/x402-bulk`) so your LLM context stays fast and clean!

## What's Included (876+ Live Tools Across 10 Niches)

- **Crypto, DeFi & Prediction Markets:** live Polymarket vs Kalshi arbitrage spreads, Base anti-honeypot new DEX pools (GoPlus + DexScreener), single & 15-token bulk ERC-20 pre-trade safety audits, DeFiLlama yields, DEX pairs, Crypto Fear & Greed, and 5-chain EVM smart money / tx / contract checks.
- **Banking, Payments & Compliance:** IBAN validation (89 SWIFT countries), EU VAT (30 countries), EU e-invoice validator (UBL 2.1 / CII / XRechnung / Peppol), ISO 20022 (`pacs.008`, `camt.052`, `pain.002`), SWIFT MT103/MT202, US NACHA ACH, UK Bacs Standard 18, GLEIF LEI lookup, and SEC EDGAR XBRL financials.
- **Web, Security & Hiring Intelligence:** URL-to-clean-Markdown extraction, RSS/Atom feeds, website contact finder, domain/RDAP/DNS/SSL/DMARC-SPF/HTTP headers/JS-CVE security audits, AI-agent website readiness score (0–100), Terraform HCL cloud security scan, B2B lead/KYB verification, airport METAR, and 316,000+ live ATS job postings.

## Quick Start

### Option 1 — Direct Remote Streamable HTTP (No Install, 10 Seconds)

- **Compact 20-Tool Hero Loop MCP (Recommended for Claude / Cursor / Windsurf):** `https://radarbg.com/mcp/x402-core`
- **Focused Niche MCP Packs:** `/mcp/x402-crypto`, `/mcp/x402-defi`, `/mcp/x402-b2b`, `/mcp/x402-compliance`, `/mcp/x402-ecommerce`, `/mcp/x402-bulk`
- **Free preview + Prepaid API Key (`$5` Card or USDC, no subscription, 1,000+ calls):** `https://radarbg.com/pay-usdc` · Live sandbox: `https://radarbg.com/micropay`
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

Set `RADAR_MCP_URL=https://radarbg.com/mcp/x402` for per-call x402 USDC settlement.

## Verification & Discovery

- MCP metadata: https://radarbg.com/.well-known/mcp.json
- Live Omni-Rail Micropayments Hub & Sandbox: https://radarbg.com/micropay
- OpenAPI x402 catalog (876+ endpoints): https://radarbg.com/x402/openapi.json
- ERC-8004 Trustless Agent `#56886`: https://radarbg.com/.well-known/erc8004.json

## Tests

```bash
node test.mjs
```

## Need a Custom MCP Server for Your API or Database?

We build custom production MCP servers (Python FastMCP & TypeScript SDK, local `stdio` or remote Streamable HTTP/SSE) connecting Claude Desktop, Claude Code, Cursor, ChatGPT, and n8n to your PostgreSQL, Supabase, CRM, or internal REST APIs:

- **Order fixed-price on Fiverr (from $95):** https://www.fiverr.com/s/Zodlr2R
- **All AI Engineering Services (MCP, GEO/llms.txt, Lovable/Cursor Fix, n8n):** https://radarbg.com/ai-services
