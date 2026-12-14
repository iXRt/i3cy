# Tiered media durations

A single duration cap for everyone is simple and wrong: it strangles
creators and invites abuse from throwaway accounts. Tier by trust:

- **Two dimensions, not one.** Cap both *short-form* and *long-form*
  separately per tier (free / subscriber / verified creator), because
  they are different products with different abuse shapes. Numbers are
  a product decision; publish the shape, keep production values private.
- **Enforce server-side, state up front.** The upload UI shows the
  caller's actual limits before the file is chosen; the server re-checks
  on session creation and again on verified completion (see
  `chunked-upload.md`). A client-side check alone is a suggestion.
- **Probe, don't trust.** Duration comes from probing the assembled
  object, never from client-declared metadata. A file that lies about
  its length is rejected or trimmed by policy, visibly.
- **No retroactive punishment.** When tiers change, existing content
  keeps playing; new limits apply to new uploads. Grandfathering is
  stated in the changelog users can read.
- **Upgrade path is a loop.** Hitting a cap shows exactly which tier
  raises it and how to get there — never a bare refusal.
- **Codec reality is separate from duration.** A within-tier file in a
  codec some devices cannot decode gets a widely-decodable rendition
  (capability-based source selection), not a rejection.

Runnable sketch: `examples/patterns/tiered-durations.mjs`.

Legitimate use preserved: every tier can publish both forms; only
over-tier length from untrusted accounts is refused, with the path up.
