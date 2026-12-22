# The degradation ledger: restoring capability chain by chain

Features rarely die in one change. They degrade by accumulation: a
fallback here, a simplified panel there, a guard that hides what it
cannot fix — until the "temporary" reduced form is the product.
Restoring capability therefore needs a ledger, not a rewrite.

## One chain per capability

Split the product into capability chains (media playback, settings,
language, notifications, messaging, navigation, …). Each chain gets
one ledger entry; chains are restored independently so a fix in one
cannot regress another through shared layers.

## Ledger entry

| Field | Meaning |
|---|---|
| Original capability | What the complete form did, in user terms |
| Degradation source | Which change/layer reduced it, and how (fallback, hiding, simplification) |
| Surviving layers | Every implementation still present, and what each does best |
| Chosen owner | The single most complete layer that will own the chain |
| Migration | Unique advantages moved from other layers into the owner |
| Removal | Layers deleted, with every reference (listeners, timers, CSS, flags) |
| Restoration | The complete capability, back in full |
| Enhancement | Efficiency added on top: first-click directness, fewer steps, state restoration, keyboard reachability, safe prefetch |
| Acceptance | Evidence the chain is whole: counts vs. data source, repeated-click stability, real-device check |

## Rules

1. **Restore, don't re-degrade.** "Optimization" that removes capability
   is a new degradation entry, not a fix. Performance work must state
   which capability it preserves.
2. **Never stack a new guard on a degraded chain.** Fix the owner;
   a patch layer is how the ledger grows.
3. **Enhancement rides on restoration.** Once the complete form is
   back, add the efficiency wins (direct first click, in-place
   playback, restored scroll/state) in the same chain — users should
   feel the recovery as an upgrade, not a return to baseline.
4. **Server verification never relaxes** to make a chain "work".
   A restored flow that bypasses checks is a security regression
   wearing a UX costume.
5. **Landed is not accepted.** A chain closes only on evidence from
   the real surface — counts reconciled, interactions repeated,
   devices varied — not on deployment success.

Legitimate use preserved: restoration returns capability to everyone;
the ledger only removes duplicated machinery, never user-facing power.
