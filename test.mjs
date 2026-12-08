import assert from "node:assert/strict";
import { forwardJsonRpc, resolveConfig } from "./bin.mjs";

// 1. Default config
const c1 = resolveConfig([], {});
assert.equal(c1.url, "https://radarbg.com/mcp");
assert.equal(c1.useX402, false);

// 2. --x402 mode
const c2 = resolveConfig(["--x402"], { RADAR_X402_PAYMENT: "sig123" });
assert.equal(c2.url, "https://radarbg.com/mcp/x402");
assert.equal(c2.useX402, true);
assert.equal(c2.paymentSig, "sig123");

// 3. Forward JSON-RPC with mock fetch
let seen = null;
const mockFetch = async (url, init) => {
  seen = { url, headers: init.headers, body: JSON.parse(init.body) };
  return {
    status: 200,
    text: async () => JSON.stringify({ jsonrpc: "2.0", id: 1, result: { ok: true } }),
  };
};
const out = await forwardJsonRpc(
  JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }),
  { url: "https://radarbg.com/mcp/x402", apiKey: "rk_test", paymentSig: "sig123" },
  mockFetch
);
assert.equal(seen.url, "https://radarbg.com/mcp/x402");
assert.equal(seen.headers["X-API-Key"], "rk_test");
assert.equal(seen.headers["PAYMENT-SIGNATURE"], "sig123");
assert.deepEqual(JSON.parse(out), { jsonrpc: "2.0", id: 1, result: { ok: true } });

// 4. Invalid JSON returns JSON-RPC -32700
const bad = JSON.parse(await forwardJsonRpc("{bad", c1, mockFetch));
assert.equal(bad.error.code, -32700);

console.log("radar-mcp-x402 tests PASS (4/4)");
