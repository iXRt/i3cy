// Minimal reference Worker: router, health, HMAC signed links, write guard.
// Independently written pattern example — not production code.

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json" },
  });

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(message)
  );
  return [...new Uint8Array(sig)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Issue a short-lived signed link for a media item. The signature binds
// item id + visibility + expiry, so a leaked link cannot be widened or
// extended. TTL here is illustrative.
export async function issueSignedLink(env, itemId, visibility) {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const payload = `${itemId}.${visibility}.${exp}`;
  const sig = await hmacHex(env.SIGNING_SECRET, payload);
  return `/media/${itemId}?v=${visibility}&exp=${exp}&sig=${sig}`;
}

export async function verifySignedLink(env, itemId, url) {
  const v = url.searchParams.get("v") || "";
  const exp = Number(url.searchParams.get("exp") || 0);
  const sig = url.searchParams.get("sig") || "";
  if (!exp || exp < Math.floor(Date.now() / 1000)) return false;
  const expected = await hmacHex(env.SIGNING_SECRET, `${itemId}.${v}.${exp}`);
  // Constant-time-ish compare for equal-length hex strings.
  if (sig.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

// Write-budget guard: KV writes are scarce; coalesce repeat writes of the
// same key inside a short window instead of writing on every request.
const lastWrite = new Map();
export async function guardedPut(kv, key, value, minIntervalMs = 60000) {
  const now = Date.now();
  if (now - (lastWrite.get(key) || 0) < minIntervalMs) return "coalesced";
  lastWrite.set(key, now);
  await kv.put(key, value);
  return "written";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/example/health") {
      return json({ ok: true, service: "reference-worker" });
    }
    if (url.pathname.startsWith("/media/")) {
      const itemId = url.pathname.slice("/media/".length);
      const ok = await verifySignedLink(env, itemId, url);
      if (!ok) return json({ error: "link expired or invalid" }, 403);
      return json({ ok: true, item: itemId, note: "serve bytes here" });
    }
    return json({ error: "not found" }, 404);
  },
};
