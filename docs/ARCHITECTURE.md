# Architecture patterns

A community platform on Cloudflare Workers, in pattern form:

```
Browser ──► Worker (router + API + static shell)
              ├─ KV        — sessions, profiles, small records
              ├─ R2        — media bytes (never public-direct; signed links)
              ├─ Durable Objects — rooms: chat, presence, live signaling
              └─ Cache API — link previews, public read models
```

Patterns worth studying:

1. **Write-budget discipline.** KV writes are the scarce resource on a free
   plan. Batch, coalesce, cache reads at the edge, and make every write
   justify itself. Count writes per user action before shipping a feature.
2. **Signed media links.** Media bytes are served only behind short-lived
   HMAC links bound to item + visibility. A leaked link expires; there is
   no permanent unauthenticated URL for an upload.
3. **No dead ends.** Every reachable control completes a full positive
   loop, or is removed together with every reference to it.
4. **Honest degraded states.** An unavailable component shows a same-size
   in-block overlay saying so, with a retry — never a silent blank, never
   fake data.
5. **Server verification is the real defense.** The client holds no
   secrets; gates are re-checked server-side, and verification failures
   surface as visible errors, not false success.
6. **External modules over monolith.** Important client structure ships as
   self-hosted, versioned modules that fail gracefully in-block instead of
   taking the page down.
