# Pattern catalog

Each entry is a pattern a developer can lift, written fresh for this
repository. "Deliberately omitted" records what stays production-private,
so the omission is a decision, not an oversight.

| # | Pattern | Doc | Deliberately omitted |
|---|---|---|---|
| 1 | Write-budget discipline for KV | `patterns/write-budget.md` | Production write counts and quotas |
| 2 | Signed, expiring media links | `patterns/signed-media.md` | Production TTL and visibility rules |
| 3 | OAuth without a dead end (no-email providers) | `patterns/oauth-no-dead-end.md` | Provider credentials, exact scopes in use |
| 4 | Captcha cascade with honest fallback | `patterns/captcha-cascade.md` | Production keys, score thresholds |
| 5 | SSRF-safe link previews | `patterns/link-preview.md` | Production allowlist and cache policy |
| 6 | External embeds without proxying bytes | `patterns/external-embeds.md` | Production provider matrix detail |
| 7 | Chunked large uploads | `patterns/chunked-upload.md` | Production size/duration tiers |
| 8 | Honest degraded states, no dead ends | `patterns/degraded-states.md` | — (UI principle, safe in full) |
| 9 | Icon buttons with bilingual semantics | `patterns/icon-buttons.md` | — (UI principle, safe in full) |
| 10 | Moderation queue with human gate | `patterns/moderation-queue.md` | Production triggers and patrol detail |
| 11 | Realtime rooms: presence leases, mode gate, targeted broadcast | `patterns/realtime-rooms.md` | Production room topology, lease/rate numbers, media pipeline |
| 12 | Notifications under a write budget | `patterns/notifications.md` | Production kinds matrix, caps, flush cadence |

| 13 | Tiered media durations | `patterns/tiered-durations.md` | Production tier values |
| 14 | Search read models | `patterns/search-read-models.md` | Production ranking weights, index layout |

| 15 | Guard-layer consolidation: one owner per component | `patterns/guard-layer-consolidation.md` | Production layer inventory, component names, timings |
| 16 | The degradation ledger: restoring capability chain by chain | `patterns/degradation-ledger.md` | Production chain list and degradation history |
| 17 | Loading logo base: first-paint identity without an image | `patterns/loading-logo-base.md` | Exact mark geometry, palette values, asset routes |

Runnable sketches for #11–#15 live in `examples/patterns/` with tests.
New patterns are added only after the production version stabilizes.
A pattern is added only after the production version is stable and any
related hardening has landed (see `SYNC_POLICY.md`).
