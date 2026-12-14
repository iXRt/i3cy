# Captcha cascade with honest fallback

One captcha provider is a single point of failure — regionally blocked,
slow, or down. Cascade instead:

1. Try the primary challenge; if it **fails to load** (not "user failed"),
   fall back to the secondary provider automatically.
2. Distinguish three outcomes server-side: *verified*, *rejected*, and
   *provider error*. Provider errors never fail open; they switch lanes
   to the other provider or to a verified alternative (e.g. an emailed
   code), and the UI says which lane the user is in.
3. Keep challenge UI from colliding with itself: an inline challenge and
   a corner badge are separate layout citizens; both must remain fully
   usable, and neither may cover the other's controls.
4. Registration codes are short-lived; issue, implant, and verify inside
   one tight window, and re-issue rather than stretching validity.

Legitimate use preserved: users in regions where one provider is
unreachable still register, through the other lane, with the same
server-side verification strength.
