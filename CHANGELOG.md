# Changelog

## Unreleased

- Brand sync to Frozen Sitos / icyFrozen (icyfrozen.com primary).
- Two patterns: guard-layer consolidation (single owner, conditional
  writes, reference-complete removal) and the degradation ledger
  (chain-by-chain capability restoration with enhancement).
- Owner-registry example with tests.
- Loading logo base pattern (first-paint code-drawn identity, mark
  geometry and palette deliberately omitted).

## 0.1.0 — initial public reference

- Initial reference draft: architecture patterns, security model,
  maintenance/sync policy with pre-publish checklist and divergence log.
- Pattern catalog (14 entries): write budget, signed media, OAuth
  no-dead-end, captcha cascade, SSRF-safe link previews, external embeds,
  chunked uploads, degraded states, icon buttons, moderation queue,
  realtime rooms (presence leases, server-side mode gate, topic
  broadcast), notifications under a write budget (coalescing, derived
  unread, backfill without unread inflation), tiered media durations,
  search read models.
  Each entry records what was deliberately omitted from production.
- Runnable room-presence, notification-fanout, tiered-duration, and
  search-projection sketches with tests.
- Runnable Worker example (router, signed links, write guard) with tests.
- Degraded-overlay UI example.
- Pre-publish secret/identifier scanner (`scripts/scan.mjs`).
- Apache-2.0 license with NOTICE (name/marks reserved), CI running tests
  and the pre-publish scan, issue/PR templates enforcing the sanitization
  rules.
- Deliberately left out: production routes, thresholds, data shapes,
  identifiers, credentials, and operational detail.
