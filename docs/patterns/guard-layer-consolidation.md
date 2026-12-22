# Guard-layer consolidation: one owner per component

The most expensive bug class in a long-lived single-page app is not a
missing feature — it is **dozens of small guard layers**, each added to
patch one symptom, gradually fighting each other: observers watching
the whole subtree, capture-phase click interceptors, timers that
re-hide or re-show panels, and cleanup passes that remove nodes another
layer just rendered. Symptoms look like data loss (a list flashes then
empties), dead buttons (a close click is eaten by a remount), and
panels that will not open or will not close — while the underlying
data and the original component are fine.

## Diagnose before patching

1. **Inventory every layer** that can create, hide, remove, or intercept
   a component: observers, timers, capture listeners, periodic sweeps.
   Count them; the count itself is usually the finding.
2. **Prove data vs. presentation.** If the API returns the items and
   they render briefly before vanishing, the defect is in the guard
   stack, not the data path. Do not "fix" the data layer.
3. **Find the fight.** Log which layer last touched a node before it
   disappeared. Two layers writing the same attribute — even with the
   same value — can trigger each other's observers in a remount loop
   that eats clicks.

## Consolidate to a single owner

- **One owner per component.** Exactly one module creates, updates, and
  destroys each component's DOM and state. Every other layer talks to
  the owner through its API; nobody reaches into its subtree.
- **Keep the most complete layer, migrate the rest.** When several
  layers implement overlapping behavior, pick the most complete one as
  the owner, move each unique advantage of the others into it, then
  delete the others **together with every reference** — listeners,
  timers, CSS, feature flags, dead imports. A removed layer with a
  surviving reference is a future resurrection.
- **Conditional writes only.** Write an attribute or class only when
  the value actually changes, and cache the last written value.
  Same-value writes are observer fuel.
- **Scope observers narrowly.** Observe the smallest subtree, with the
  fewest mutation types, for the shortest lifetime — and disconnect on
  teardown. A permanent whole-document observer is a standing tax on
  every interaction and a standing invitation to loops.
- **No capture-phase vetoes.** Intercepting clicks before the owner
  sees them creates orphan overlays and dead controls. If a global
  concern (e.g. dismiss-on-outside-click) exists, the owner registers
  for it explicitly.
- **Timers re-check state.** A delayed action must re-read current
  preferences/state when it fires, not act on what was true when it was
  scheduled — otherwise it resurrects UI the user just dismissed.

## Verify

- Geometry and visibility are stable across repeated clicks, tab
  switches, and idle time; counts match the data source.
- Removing each remaining guard one at a time (in a test build) breaks
  nothing it was supposedly protecting — or the protection moves into
  the owner first.
- Interaction latency is measured, not assumed: no layer may add a
  perceptible delay to first click feedback.

Runnable sketch: `examples/patterns/owner-registry.mjs` — a registry
that refuses a second owner for the same component and makes
conditional writes the default.

Legitimate use preserved: every protection the guards provided still
exists, owned in one place; only the duplication and cross-fire are
removed.
