# Frozen Sitos Reference Implementation

A sanitized, independently written reference implementation of patterns used
by a Cloudflare Workers–based community platform (the production site that
inspired it is icyFrozen｜Universal Fantacy / Frozen Sitos ([icyfrozen.com](https://icyfrozen.com)).

The production brand mark itself is not part of this reference; only
the patterns around it are documented.

**This is not the production codebase.** Names, routes, thresholds, data
shapes, and internal structure are deliberately different. Nothing here is
copied from production, and production secrets, identifiers, and operational
details never enter this repository. Developers can study the *patterns* —
routing, signed media links, write-budget discipline, honest degraded states —
without the reference becoming a map for targeted attacks on the live site.

## What's inside

- `docs/PATTERNS.md` — catalog of 17 patterns (write budget, signed media,
  OAuth no-dead-end, captcha cascade, link previews, external embeds,
  chunked uploads, degraded states, icon buttons, moderation queue, realtime rooms, notifications, tiered durations, search read models, guard-layer consolidation, degradation ledger, loading logo base), each
  recording what was deliberately omitted from production
- `docs/ARCHITECTURE.md` — component map and data-flow patterns
- `docs/SECURITY_MODEL.md` — threat model and the sanitization rules
- `docs/SYNC_POLICY.md` — how this repo is maintained relative to production
- `examples/worker/` — a minimal, runnable Worker: router, health endpoint,
  HMAC signed-link issue/verify, and a write-budget guard, with tests
  (`node --test examples/worker/test/worker.test.mjs`)
- `examples/ui/degraded-overlay.html` — same-size in-block degraded state
  with retry (no silent failures, no dead ends)
- `scripts/scan.mjs` — pre-publish secret/identifier scanner; must pass
  before any release

## Quick start (example Worker)

```bash
cd examples/worker
cp wrangler.example.toml wrangler.toml   # fill in your own account values
npx wrangler dev
```

## Develop

```bash
npm test       # example tests
npm run scan   # pre-publish secret/identifier scan; must pass
```

## License

Apache-2.0 (see `LICENSE` and `NOTICE`). The Frozen Sitos / icyFrozen names and marks are not
licensed; see Section 6 of the license.
