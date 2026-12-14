#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio <-> Streamable HTTP bridge for Radar (https://radarbg.com/mcp).
 *
 * Modes:
 *   1. Default (free quota + optional RADAR_API_KEY from https://radarbg.com/micropay or /pay-usdc):
 *        npx -y @martinpython/radar-mcp-x402
 *   2. Curated x402 Core (compact context for LLM agents — Base/Arbitrum/Polygon USDC):
 *        npx -y @martinpython/radar-mcp-x402 --core
 *   3. Full-catalog x402 pay-per-call (1,000+ tools via https://radarbg.com/mcp/x402):
 *        npx -y @martinpython/radar-mcp-x402 --x402
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

export const VERSION = "1.0.1";

const DEFAULT_TIMEOUT_MS = 60_000;
const RETRYABLE_METHODS = new Set([
  "initialize",
  "ping",
  "tools/list",
  "resources/list",
  "prompts/list",
]);
const RETRYABLE_STATUSES = new Set([502, 503, 504]);

const HELP_TEXT = `@martinpython/radar-mcp-x402 v${VERSION}
Zero-dependency MCP stdio <-> Streamable HTTP bridge for Radar (https://radarbg.com/mcp)

Usage:
  npx -y @martinpython/radar-mcp-x402 [options]

Options:
  --core            Use curated x402 Core MCP endpoint (https://radarbg.com/mcp/x402-core)
  --x402            Use full-catalog x402 MCP endpoint (https://radarbg.com/mcp/x402)
  --url <url>       Override upstream MCP endpoint URL
  --timeout <ms>    Per-request timeout in milliseconds (default: ${DEFAULT_TIMEOUT_MS})
  -v, --version     Print version and exit
  -h, --help        Show this help message and exit

Environment Variables:
  RADAR_API_KEY         Optional Radar API key (rk_... from https://radarbg.com/micropay or /pay-usdc)
  RADAR_MCP_CORE        Set to 1 or true to enable --core mode
  RADAR_X402            Set to 1 or true to enable --x402 mode
  RADAR_MCP_URL         Override upstream MCP endpoint URL
  RADAR_X402_PAYMENT    Optional x402 PAYMENT-SIGNATURE header value
  RADAR_TIMEOUT_MS      Per-request timeout in milliseconds (default: ${DEFAULT_TIMEOUT_MS})
`;

function parseFlagValue(argv, flag) {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === flag && i + 1 < argv.length) return argv[i + 1];
    if (arg.startsWith(`${flag}=`)) return arg.slice(flag.length + 1);
  }
  return null;
}

export function resolveConfig(argv = process.argv.slice(2), env = process.env) {
  const showHelp = argv.includes("--help") || argv.includes("-h");
  const showVersion = argv.includes("--version") || argv.includes("-v");
  const useCore = argv.includes("--core") || env.RADAR_MCP_CORE === "1" || env.RADAR_MCP_CORE === "true";
  const useX402 = useCore || argv.includes("--x402") || env.RADAR_X402 === "1" || env.RADAR_X402 === "true";
  const defaultUrl = useCore
    ? "https://radarbg.com/mcp/x402-core"
    : useX402
      ? "https://radarbg.com/mcp/x402"
      : "https://radarbg.com/mcp";
  const url = (parseFlagValue(argv, "--url") || env.RADAR_MCP_URL || defaultUrl).trim();
  const apiKey = (env.RADAR_API_KEY || "").trim();
  const paymentSig = (env.RADAR_X402_PAYMENT || "").trim();
  const rawTimeout = parseFlagValue(argv, "--timeout") ?? env.RADAR_TIMEOUT_MS;
  const parsedTimeout = rawTimeout !== null && rawTimeout !== undefined ? Number(rawTimeout) : DEFAULT_TIMEOUT_MS;
  const timeoutMs = Number.isFinite(parsedTimeout) && parsedTimeout > 0 ? Math.floor(parsedTimeout) : DEFAULT_TIMEOUT_MS;

  return { showHelp, showVersion, useCore, useX402, url, apiKey, paymentSig, timeoutMs };
}

function getHeader(res, name) {
  if (!res?.headers) return null;
  if (typeof res.headers.get === "function") return res.headers.get(name);
  const lower = name.toLowerCase();
  for (const [k, v] of Object.entries(res.headers)) {
    if (k.toLowerCase() === lower) return v;
  }
  return null;
}

function extractSsePayloads(text) {
  const payloads = [];
  let dataLines = [];
  for (const rawLine of text.split(/\r?\n/)) {
    if (rawLine.startsWith("data:")) {
      dataLines.push(rawLine.slice(5).trimStart());
    } else if (rawLine === "" && dataLines.length > 0) {
      const joined = dataLines.join("\n").trim();
      if (joined && joined !== "[DONE]") payloads.push(joined);
      dataLines = [];
    }
  }
  if (dataLines.length > 0) {
    const joined = dataLines.join("\n").trim();
    if (joined && joined !== "[DONE]") payloads.push(joined);
  }
  return payloads;
}

function makeRpcError(id, code, message, data) {
  const error = data !== undefined ? { code, message, data } : { code, message };
  return JSON.stringify({ jsonrpc: "2.0", id, error });
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function forwardJsonRpc(line, cfg, fetchImpl = globalThis.fetch, state = null) {
  const trimmed = String(line || "").trim();
  if (!trimmed) return null;

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return makeRpcError(null, -32700, "Parse error");
  }

  const isNotification =
    parsed &&
    !Array.isArray(parsed) &&
    typeof parsed === "object" &&
    (parsed.id === undefined || parsed.id === null);

  if (state && parsed?.method === "initialize" && parsed?.params?.protocolVersion) {
    state.protocolVersion = String(parsed.params.protocolVersion);
  }

  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json, text/event-stream",
    "User-Agent": `radar-mcp-x402/${VERSION}`,
  };
  if (cfg.apiKey) headers["X-API-Key"] = cfg.apiKey;
  if (cfg.paymentSig) headers["PAYMENT-SIGNATURE"] = cfg.paymentSig;
  if (state?.sessionId) headers["Mcp-Session-Id"] = state.sessionId;
  if (state?.protocolVersion) headers["Mcp-Protocol-Version"] = state.protocolVersion;

  const canRetry = Boolean(parsed && typeof parsed.method === "string" && RETRYABLE_METHODS.has(parsed.method));
  const maxAttempts = canRetry ? 2 : 1;
  const timeoutMs = cfg.timeoutMs || DEFAULT_TIMEOUT_MS;
  const body = JSON.stringify(parsed);

  let lastErr = null;
  let res = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const fetchOpts = { method: "POST", headers, body };
      if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
        fetchOpts.signal = AbortSignal.timeout(timeoutMs);
      }
      res = await fetchImpl(cfg.url, fetchOpts);
      if (attempt < maxAttempts && RETRYABLE_STATUSES.has(res.status)) {
        await sleep(250);
        continue;
      }
      lastErr = null;
      break;
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts) {
        await sleep(250);
        continue;
      }
    }
  }

  if (lastErr) {
    if (isNotification) return null;
    const isTimeout = lastErr?.name === "TimeoutError" || lastErr?.name === "AbortError";
    const msg = isTimeout
      ? `Radar MCP request timed out after ${timeoutMs}ms`
      : `Radar MCP bridge error: ${lastErr?.message || String(lastErr)}`;
    return makeRpcError(parsed.id ?? null, -32000, msg);
  }

  if (state) {
    const sid = getHeader(res, "mcp-session-id");
    if (sid) state.sessionId = sid;
  }

  if (res.status === 202 || res.status === 204 || isNotification) {
    // Drain body if any to allow keep-alive socket reuse
    try {
      if (typeof res.text === "function") await res.text();
    } catch {}
    return null;
  }

  const text = (await res.text()).trim();
  const contentType = (getHeader(res, "content-type") || "").toLowerCase();

  if (contentType.includes("text/event-stream")) {
    const events = extractSsePayloads(text);
    if (events.length === 0) return null;
    const compactEvents = events.map((ev) => {
      try {
        return JSON.stringify(JSON.parse(ev));
      } catch {
        return ev.replace(/\r?\n/g, " ").trim();
      }
    });
    return compactEvents.join("\n");
  }

  if (text) {
    try {
      const obj = JSON.parse(text);
      if (state && obj?.result?.protocolVersion) {
        state.protocolVersion = String(obj.result.protocolVersion);
      }
      return JSON.stringify(obj);
    } catch {
      // Fall through to structured HTTP error if non-JSON
    }
  }

  if (res.status >= 400) {
    const errData = { httpStatus: res.status };
    const paymentRequired = getHeader(res, "payment-required");
    const priceUsd = getHeader(res, "x-radar-price-usd");
    const docs = getHeader(res, "x-radar-docs");
    if (paymentRequired) errData.paymentRequired = paymentRequired;
    if (priceUsd) errData.priceUsd = priceUsd;
    if (docs) errData.docs = docs;
    if (text) errData.body = text.slice(0, 300);

    const code = res.status === 402 ? -32002 : -32000;
    const message =
      res.status === 402
        ? "Payment required (x402). Set RADAR_API_KEY (https://radarbg.com/micropay) or RADAR_X402_PAYMENT."
        : `Radar MCP HTTP ${res.status}`;
    return makeRpcError(parsed.id ?? null, code, message, errData);
  }

  if (!text) return null;
  return text.replace(/\r?\n/g, " ").trim();
}

export function isMainModule(metaUrl = import.meta.url, argv1 = process.argv[1]) {
  if (!argv1) return false;
  try {
    const selfPath = fs.realpathSync(fileURLToPath(metaUrl));
    const entryPath = fs.realpathSync(path.resolve(argv1));
    return selfPath === entryPath;
  } catch {
    try {
      return path.resolve(fileURLToPath(metaUrl)) === path.resolve(argv1);
    } catch {
      return false;
    }
  }
}

async function main() {
  const cfg = resolveConfig();
  if (cfg.showHelp) {
    process.stdout.write(HELP_TEXT);
    return;
  }
  if (cfg.showVersion) {
    process.stdout.write(`${VERSION}\n`);
    return;
  }

  process.stdout.on("error", (err) => {
    if (err?.code === "EPIPE") process.exit(0);
  });

  const state = { sessionId: null, protocolVersion: null };
  const inFlight = new Set();
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

  rl.on("line", (line) => {
    const task = forwardJsonRpc(line, cfg, globalThis.fetch, state)
      .then((out) => {
        if (out && !process.stdout.destroyed) {
          process.stdout.write(out + "\n");
        }
      })
      .catch((err) => {
        process.stderr.write(`radar-mcp-x402 error: ${err?.message || err}\n`);
      })
      .finally(() => {
        inFlight.delete(task);
      });
    inFlight.add(task);
  });

  await new Promise((resolve) => rl.once("close", resolve));
  if (inFlight.size > 0) {
    await Promise.allSettled(inFlight);
  }
}

if (isMainModule()) {
  main().catch((e) => {
    process.stderr.write(`radar-mcp-x402 fatal: ${e?.message || e}\n`);
    process.exit(1);
  });
}
