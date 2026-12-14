# SSRF-safe link previews

Unfurling a user-supplied URL server-side is an SSRF invitation. The
pattern that keeps it safe and cheap:

- Fetch only `http(s)` URLs; resolve and reject private, loopback, and
  link-local destinations **after** DNS, and re-check on every redirect
  hop with a small hop cap.
- Cap response size and time; read only the head/metadata region, never
  stream an unbounded body into memory.
- Parse Open Graph / Twitter Card / `<title>` with a tolerant parser;
  treat every extracted string as untrusted text (escape on render, cap
  lengths, strip control characters).
- Cache the preview in the Cache API keyed by normalized URL — zero
  database writes per preview, and repeat shares are free.
- Render the card from cached metadata only; never proxy the target's
  bytes through your origin.
- Failure is a plain link card, not an error state: the post still works.

Legitimate use preserved: any public page can be previewed; only
non-public destinations and unbounded fetches are refused.
