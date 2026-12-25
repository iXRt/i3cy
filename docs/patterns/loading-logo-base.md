# Loading logo base: first-paint identity without an image

A cold start that shows a blank white screen for seconds reads as
broken, even when everything behind it works. The fix is a **logo
base**: the brand mark, drawn in pure code, present from the first
paint of every load — then gone the moment real content is ready.

## Rules

1. **First paint, every load.** Inline the mark in the document head
   (markup + style, no request). It must appear on ordinary reloads
   and recent reopens, not only on a long-absence splash screen —
   a splash that almost never shows does not cover the blank wait
   users actually see.
2. **Pure code, zero image references.** Draw the mark with CSS/SVG
   shapes in flat colors. No `<img>`, no background URL, no webfont:
   nothing to fetch, nothing for a crawler to prioritize, nothing
   that can 404. Decorative framing (grids, rings, connector lines,
   glows) is removed — the mark alone, exactly as designed.
3. **Logo only, no wordmark.** The base is identity, not a headline.
   Keep an accessible name (`aria-label`) for assistive technology;
   visible text is not needed and ages worse than the mark.
4. **Theme-paired variants.** Ship a light-theme and a dark-theme
   palette plus a monochrome fallback for forced-colors mode, all
   from the same geometry. The base must never flash the wrong
   theme before scripts run: decide from the stored preference /
   media query in the inline head block.
5. **Exit on readiness, honestly on timeout.** When the app shell is
   interactive, fade the base out once — no remount loops, no
   reappearance on route change. If loading exceeds a generous
   bound, swap the base for an honest status with a retry action
   instead of spinning forever; a user dismissal is final for that
   load.
6. **One owner.** The base, the long-absence splash, and the app
   shell share one lifecycle owner (see guard-layer consolidation):
   layered splash systems that hide each other are how blank screens
   survive "fixes".

## What stays out of this pattern

Exact mark geometry, palette values, and asset routes are brand
identity, not pattern. Any implementation should draw its own mark
with its own coordinates and colors; the transferable part is the
lifecycle above.

Legitimate use preserved: identity is visible during every wait,
content and interactions are untouched, and reduced-motion users
get a static mark with no animation.
