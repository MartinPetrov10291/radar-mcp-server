# Radar Agent Tools — MCP Server (317+ Deterministic APIs)

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP-blue)](https://radarbg.com/mcp)
[![x402 USDC](https://img.shields.io/badge/x402-Base%20%7C%20Arbitrum%20%7C%20Polygon%20USDC-green)](https://radarbg.com/mcp/x402)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Zero-dependency stdio-to-Streamable-HTTP bridge and remote MCP server exposing **317+ sub-second (<1s) deterministic tools** from official open and on-chain sources — no LLM hallucinations, pure structured JSON.

## What's Included (317+ Live Tools)

- **Crypto, DeFi & Prediction Markets:** live Polymarket vs Kalshi arbitrage spreads, Base anti-honeypot new DEX pools (GoPlus + DexScreener), single & 15-token bulk ERC-20 pre-trade safety audits, DeFiLlama yields, DEX pairs, Crypto Fear & Greed, and 5-chain EVM smart money / tx / contract checks.
- **Banking, Payments & Compliance:** IBAN validation (89 SWIFT countries), EU VAT (30 countries), EU e-invoice validator (UBL 2.1 / CII / XRechnung / Peppol), ISO 20022 (`pacs.008`, `camt.052`, `pain.002`), SWIFT MT103/MT202, US NACHA ACH, UK Bacs Standard 18, GLEIF LEI lookup, and SEC EDGAR XBRL financials.
- **Web, Security & Hiring Intelligence:** URL-to-clean-Markdown extraction, RSS/Atom feeds, website contact finder, domain/RDAP/DNS/SSL/DMARC-SPF/HTTP headers/JS-CVE security audits, AI-agent website readiness score (0–100), Terraform HCL cloud security scan, B2B lead/KYB verification, airport METAR, and 316,000+ live ATS job postings.

## Quick Start

### Option 1 — Direct Remote Streamable HTTP (No Install)

- **Free preview + API key endpoint:** `https://radarbg.com/mcp` (5 free calls/day/IP; API keys from `$10` USDC at https://radarbg.com/pay-usdc)
- **Zero-signup pay-per-call x402 USDC endpoint (Base / Arbitrum / Polygon):** `https://radarbg.com/mcp/x402`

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
- OpenAPI x402 catalog (353 endpoints): https://radarbg.com/x402/openapi.json
- ERC-8004 Trustless Agent `#56886`: https://radarbg.com/.well-known/erc8004.json

## Tests

```bash
node test.mjs
```
