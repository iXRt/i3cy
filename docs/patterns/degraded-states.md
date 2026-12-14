# Honest degraded states, no dead ends

Two rules cover most "the site feels broken" reports:

1. **No dead ends.** Every reachable control, page, and flow completes a
   full positive loop — feedback, retry or undo, a way back. If a route
   cannot complete, either open it by another means or remove it together
   with every reference pointing at it. A button that does nothing is a
   bug, even if the feature behind it is "not ready".
2. **Degrade in-block, at full size.** When a component is unavailable,
   it shows a same-size overlay inside its own block saying so
   ("temporarily unavailable / under maintenance") with a retry action.
   Loading shows a dynamic in-block indicator that is removed on success
   and converts to the overlay on failure. Never a silent blank, never
   fake data standing in for real content, never a spinner that outlives
   its request.

State checklist for every component: loading, empty, error, not-enabled,
success — each with bilingual copy, a mobile form, and accessibility
labels. Empty is a designed state ("nothing here yet, here's how to add
the first one"), not an absence of design.

Example: `examples/ui/degraded-overlay.html`.
