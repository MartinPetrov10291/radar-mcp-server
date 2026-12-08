#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio <-> Streamable HTTP bridge for Radar (https://radarbg.com/mcp).
 *
 * Modes:
 *   1. Default (free quota + optional RADAR_API_KEY from https://radarbg.com/pay-usdc or /pricing):
 *        npx -y @martinpython/radar-mcp-x402
 *   2. Pure x402 pay-per-call (Base USDC via https://radarbg.com/mcp/x402):
 *        npx -y @martinpython/radar-mcp-x402 --x402
 */
import path from "node:path";
import readline from "node:readline";
import { pathToFileURL } from "node:url";

export function resolveConfig(argv = process.argv.slice(2), env = process.env) {
  const useX402 = argv.includes("--x402") || env.RADAR_X402 === "1" || env.RADAR_X402 === "true";
  const url = env.RADAR_MCP_URL || (useX402 ? "https://radarbg.com/mcp/x402" : "https://radarbg.com/mcp");
  const apiKey = (env.RADAR_API_KEY || "").trim();
  const paymentSig = (env.RADAR_X402_PAYMENT || "").trim();
  return { useX402, url, apiKey, paymentSig };
}

export async function forwardJsonRpc(line, cfg, fetchImpl = globalThis.fetch) {
  const trimmed = String(line || "").trim();
  if (!trimmed) return null;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }

  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "User-Agent": "radar-mcp-x402/1.0.0",
  };
  if (cfg.apiKey) headers["X-API-Key"] = cfg.apiKey;
  if (cfg.paymentSig) headers["PAYMENT-SIGNATURE"] = cfg.paymentSig;

  try {
    const res = await fetchImpl(cfg.url, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    });
    if (res.status === 202 || res.status === 204) return null;
    const text = await res.text();
    if (!text.trim()) return null;
    try {
      return JSON.stringify(JSON.parse(text));
    } catch {
      return text.replace(/\r?\n/g, " ").trim();
    }
  } catch (err) {
    if (parsed && parsed.id !== undefined && parsed.id !== null) {
      return JSON.stringify({
        jsonrpc: "2.0",
        id: parsed.id,
        error: { code: -32000, message: `Radar MCP bridge error: ${err?.message || String(err)}` },
      });
    }
    return null;
  }
}

async function main() {
  const cfg = resolveConfig();
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of rl) {
    const out = await forwardJsonRpc(line, cfg);
    if (out) process.stdout.write(out + "\n");
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((e) => {
    process.stderr.write(`radar-mcp-x402 fatal: ${e?.message || e}\n`);
    process.exit(1);
  });
}
