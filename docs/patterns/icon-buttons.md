# Icon buttons with bilingual semantics

Prefer icon buttons over text buttons: the icon's internal structure and
state changes express function and status (play/pause, bell with/without
dot, heart filled/outline). Removing text must not remove meaning:

- Every icon button carries a bilingual tooltip **and** `aria-label`;
  the label names the action, not the picture ("Retry / 重试", not
  "circular arrow").
- Hit target at least 40×40 px, even when the glyph is smaller.
- State is never color alone: pair color with shape, fill, or a badge.
- Disabled buttons say why (tooltip/aria), and a disabled control that
  a visitor can fix by signing in routes to sign-in instead of sitting
  grey and silent.
- Respect `prefers-reduced-motion`: state changes still read clearly
  with animation removed.
- One icon system: consistent stroke, size grid, and color tokens across
  header, sidebar, footer, and dialogs — mismatched icons read as
  mismatched components.
