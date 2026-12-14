import assert from "node:assert/strict";
import cp from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { VERSION, forwardJsonRpc, resolveConfig } from "./bin.mjs";

const binPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "bin.mjs");
let passed = 0;
function ok(name) {
  passed += 1;
}

// 1. Default config
{
  const c = resolveConfig([], {});
  assert.equal(c.url, "https://radarbg.com/mcp");
  assert.equal(c.useCore, false);
  assert.equal(c.useX402, false);
  assert.equal(c.timeoutMs, 60_000);
  ok("default config");
}

// 2. --core & --x402 & --url & --timeout
{
  const core = resolveConfig(["--core"], {});
  assert.equal(core.url, "https://radarbg.com/mcp/x402-core");
  assert.equal(core.useCore, true);
  assert.equal(core.useX402, true);

  const x402 = resolveConfig(["--x402", "--timeout=12345"], { RADAR_X402_PAYMENT: "sig123" });
  assert.equal(x402.url, "https://radarbg.com/mcp/x402");
  assert.equal(x402.paymentSig, "sig123");
  assert.equal(x402.timeoutMs, 12345);

  const custom = resolveConfig(["--url", "http://127.0.0.1:9999/mcp"], { RADAR_TIMEOUT_MS: "5000" });
  assert.equal(custom.url, "http://127.0.0.1:9999/mcp");
  assert.equal(custom.timeoutMs, 5000);
  ok("cli flags and env");
}

// 3. Forward JSON-RPC + compact multi-line JSON + session/protocol propagation
{
  const seen = [];
  const state = { sessionId: null, protocolVersion: null };
  const mockFetch = async (url, init) => {
    seen.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    return {
      status: 200,
      headers: new Headers({
        "content-type": "application/json",
        "mcp-session-id": "sess_abc123",
      }),
      text: async () => "{\n  \"jsonrpc\": \"2.0\",\n  \"id\": 1,\n  \"result\": { \"protocolVersion\": \"2024-11-05\" }\n}",
    };
  };

  const out1 = await forwardJsonRpc(
    JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05" } }),
    { url: "https://radarbg.com/mcp/x402", apiKey: "rk_test", paymentSig: "sig123", timeoutMs: 5000 },
    mockFetch,
    state
  );
  assert.ok(!out1.includes("\n"), "response must be single-line NDJSON");
  assert.equal(state.sessionId, "sess_abc123");
  assert.equal(seen[0].headers["X-API-Key"], "rk_test");
  assert.equal(seen[0].headers["PAYMENT-SIGNATURE"], "sig123");

  await forwardJsonRpc(
    JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping" }),
    { url: "https://radarbg.com/mcp/x402", apiKey: "rk_test", paymentSig: "", timeoutMs: 5000 },
    mockFetch,
    state
  );
  assert.equal(seen[1].headers["Mcp-Session-Id"], "sess_abc123");
  assert.equal(seen[1].headers["Mcp-Protocol-Version"], "2024-11-05");
  ok("session propagation and compact NDJSON");
}

// 4. SSE (text/event-stream) extraction
{
  const mockFetch = async () => ({
    status: 200,
    headers: new Headers({ "content-type": "text/event-stream" }),
    text: async () => 'event: message\ndata: {"jsonrpc":"2.0","id":7,"result":{"ok":true}}\n\n',
  });
  const out = await forwardJsonRpc(
    JSON.stringify({ jsonrpc: "2.0", id: 7, method: "ping" }),
    resolveConfig([], {}),
    mockFetch
  );
  assert.deepEqual(JSON.parse(out), { jsonrpc: "2.0", id: 7, result: { ok: true } });
  ok("SSE response parsing");
}

// 5. Notifications (no id) must never emit stdout
{
  const mockFetch = async () => ({
    status: 500,
    headers: new Headers({ "content-type": "text/plain" }),
    text: async () => "Internal error",
  });
  const out = await forwardJsonRpc(
    JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    resolveConfig([], {}),
    mockFetch
  );
  assert.equal(out, null);
  ok("notifications suppressed");
}

// 6. Non-JSON 402 Payment Required wrapped cleanly into JSON-RPC error
{
  const mockFetch = async () => ({
    status: 402,
    headers: new Headers({
      "content-type": "text/plain",
      "x-radar-price-usd": "0.005",
      "payment-required": "base64payload",
    }),
    text: async () => "Payment Required",
  });
  const out = JSON.parse(
    await forwardJsonRpc(
      JSON.stringify({ jsonrpc: "2.0", id: 9, method: "tools/call", params: { name: "web_read" } }),
      resolveConfig(["--core"], {}),
      mockFetch
    )
  );
  assert.equal(out.id, 9);
  assert.equal(out.error.code, -32002);
  assert.equal(out.error.data.httpStatus, 402);
  assert.equal(out.error.data.priceUsd, "0.005");
  assert.equal(out.error.data.paymentRequired, "base64payload");
  ok("HTTP 402 structured error");
}

// 7. Safe retry on 503 for tools/list, NO retry for tools/call
{
  let listCalls = 0;
  const listFetch = async () => {
    listCalls += 1;
    if (listCalls === 1) return { status: 503, headers: new Headers(), text: async () => "unavailable" };
    return { status: 200, headers: new Headers({ "content-type": "application/json" }), text: async () => '{"jsonrpc":"2.0","id":3,"result":{"tools":[]}}' };
  };
  const listOut = JSON.parse(
    await forwardJsonRpc(JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/list" }), resolveConfig([], {}), listFetch)
  );
  assert.equal(listCalls, 2);
  assert.deepEqual(listOut.result.tools, []);

  let toolCalls = 0;
  const toolFetch = async () => {
    toolCalls += 1;
    return { status: 503, headers: new Headers(), text: async () => "unavailable" };
  };
  const toolOut = JSON.parse(
    await forwardJsonRpc(JSON.stringify({ jsonrpc: "2.0", id: 4, method: "tools/call" }), resolveConfig([], {}), toolFetch)
  );
  assert.equal(toolCalls, 1, "tools/call must never be retried automatically");
  assert.equal(toolOut.error.data.httpStatus, 503);
  ok("idempotent retry safety");
}

// 8. Invalid JSON returns JSON-RPC -32700
{
  const bad = JSON.parse(await forwardJsonRpc("{bad", resolveConfig([], {}), async () => { throw new Error("should not fetch"); }));
  assert.equal(bad.error.code, -32700);
  ok("invalid JSON -32700");
}

// 9. CLI --version and --help
{
  const ver = cp.spawnSync(process.execPath, [binPath, "--version"], { encoding: "utf8" });
  assert.equal(ver.status, 0);
  assert.equal(ver.stdout.trim(), VERSION);

  const help = cp.spawnSync(process.execPath, [binPath, "--help"], { encoding: "utf8" });
  assert.equal(help.status, 0);
  assert.match(help.stdout, /--core/);
  ok("CLI --version and --help");
}

// 10. Symlink execution (npx simulation) + concurrent out-of-order dispatch
{
  const server = http.createServer((req, res) => {
    let raw = "";
    req.on("data", (chunk) => { raw += chunk; });
    req.on("end", () => {
      const msg = JSON.parse(raw);
      const delay = msg.id === 1 ? 150 : 10;
      setTimeout(() => {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ jsonrpc: "2.0", id: msg.id, result: { delayed: delay } }));
      }, delay);
    });
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const tmpLink = path.join(os.tmpdir(), `radar-mcp-x402-symlink-${process.pid}.mjs`);
  try {
    fs.symlinkSync(binPath, tmpLink);
    const input = [
      JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "slow" } }),
      JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "fast" } }),
    ].join("\n") + "\n";

    const child = cp.spawn(process.execPath, [tmpLink, "--url", `http://127.0.0.1:${port}/mcp`], {
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => { stdout += d.toString("utf8"); });
    child.stderr.on("data", (d) => { stderr += d.toString("utf8"); });
    child.stdin.end(input);
    const code = await new Promise((resolve, reject) => {
      child.once("error", reject);
      child.once("close", resolve);
    });
    assert.equal(code, 0, `stderr: ${stderr}`);
    const lines = stdout.trim().split("\n").map((l) => JSON.parse(l));
    assert.equal(lines.length, 2);
    // Fast request (id=2) must arrive BEFORE slow request (id=1), proving concurrent dispatch
    assert.equal(lines[0].id, 2, "expected concurrent out-of-order completion");
    assert.equal(lines[1].id, 1);
  } finally {
    try { fs.unlinkSync(tmpLink); } catch {}
    server.close();
  }
  ok("symlink npx execution and concurrent dispatch");
}

console.log(`radar-mcp-x402 tests PASS (${passed}/${passed})`);
