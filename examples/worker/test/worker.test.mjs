// Run: node --test examples/worker/test/worker.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import worker, {
  issueSignedLink,
  verifySignedLink,
  guardedPut,
} from "../src/index.js";

const env = { SIGNING_SECRET: "test-only-secret" };

test("signed link verifies, tampering and expiry fail", async () => {
  const link = await issueSignedLink(env, "item-1", "public");
  const url = new URL(link, "https://example.com");
  assert.equal(await verifySignedLink(env, "item-1", url), true);

  const widened = new URL(link, "https://example.com");
  widened.searchParams.set("v", "private");
  assert.equal(await verifySignedLink(env, "item-1", widened), false);

  const expired = new URL(link, "https://example.com");
  expired.searchParams.set("exp", "1");
  assert.equal(await verifySignedLink(env, "item-1", expired), false);

  assert.equal(await verifySignedLink(env, "item-2", url), false);
});

test("guardedPut coalesces repeat writes inside the window", async () => {
  const writes = [];
  const kv = { put: async (k, v) => writes.push([k, v]) };
  assert.equal(await guardedPut(kv, "k", "1"), "written");
  assert.equal(await guardedPut(kv, "k", "2"), "coalesced");
  assert.deepEqual(writes, [["k", "1"]]);
});

test("router: health, media gate, 404", async () => {
  const health = await worker.fetch(
    new Request("https://example.com/api/example/health"),
    env
  );
  assert.equal(health.status, 200);

  const unsigned = await worker.fetch(
    new Request("https://example.com/media/item-1"),
    env
  );
  assert.equal(unsigned.status, 403);

  const link = await issueSignedLink(env, "item-1", "public");
  const signed = await worker.fetch(
    new Request("https://example.com" + link),
    env
  );
  assert.equal(signed.status, 200);

  const missing = await worker.fetch(
    new Request("https://example.com/nope"),
    env
  );
  assert.equal(missing.status, 404);
});
