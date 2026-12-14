# Notifications under a write budget

Notifications are where a write budget goes to die: one popular post can
fan out into thousands of writes. The pattern is coalesce, derive, cap.

## Coalesce before writing

- Events are keyed by **(recipient, kind, target)**: fifty likes on one
  post are one notification with a count and the latest actor, not fifty
  rows. Coalescing happens in memory / a queue object; storage sees one
  upsert per key per flush window.
- The flush cadence is bounded and stated. "Near-real-time, batched"
  beats "instant, then quota-exhausted at noon".

## Derive counts, cap lists

- Unread count is **derived** from the stored list (or a single counter
  updated in the same write), never a second source of truth that can
  drift from the list it summarizes. A badge that disagrees with the
  panel is a bug users can see.
- The stored list is capped (newest N, illustrative), with older items
  expiring by TTL. Backfilling historical items into a new surface must
  not inflate unread counts: backfill as already-read.
- Mark-read is idempotent and scoped: opening the panel, opening one
  item, and "mark all" are three different operations; each is safe to
  retry and none resurrects read items.

## Honest states

- Empty panel is a designed state ("nothing yet" + what will appear
  here), not a blank box. Load failure is an in-block overlay with
  retry, sized like the panel. A visitor who cannot have notifications
  gets a sign-in route, not a dead bell.
- Every notification deep-links to its target and completes the loop:
  tap → land on the item, highlighted if needed → back returns to the
  panel state you left.

Runnable sketch: `examples/patterns/notification-fanout.mjs`
(coalescing, derived unread, idempotent mark-read) with tests.

Legitimate use preserved: creators still reach every follower; only the
platform's own bookkeeping writes are batched.
