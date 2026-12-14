# Write-budget discipline for KV

On a free tier, KV writes — not reads, not CPU — are the budget that runs
out first, and the quota is account-wide across namespaces. Design as if
every write costs money, because at scale it does.

Rules that hold up in practice:

1. **Count writes per user action before shipping.** If one click can fan
   out into unbounded writes, redesign first.
2. **Coalesce.** Presence, counters, and "last seen" stamps do not need a
   write per event; keep the hot value in memory / a Durable Object and
   flush at a bounded cadence. See `guardedPut` in the Worker example.
3. **Read models over write amplification.** Build public list views into
   a small number of cached documents instead of updating many keys.
4. **TTL everything transient.** Sessions, codes, and queues expire on
   their own; a key without a TTL is a future cleanup project.
5. **Same-key writes are serialized by the platform.** Design keys so
   concurrent writers rarely contend, and never rely on read-after-write
   immediacy at the edge — poll or version instead.
6. **Degrade honestly at the cap.** When the budget is exhausted, the UI
   says so in-block with a retry; it never silently drops user work.

Legitimate use preserved: none of this limits what creators can publish;
it limits how often the platform re-writes its own bookkeeping.
