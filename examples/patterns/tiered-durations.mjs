// Tiered duration gate sketch. Numbers illustrative, shape is the point.

export const TIERS = {
  free: { shortSec: 180, longSec: 1800 },
  subscriber: { shortSec: 900, longSec: 10800 },
  creator: { shortSec: 900, longSec: 21600 },
};

// form: "short" | "long". Returns a displayable verdict, never a bare no.
export function checkDuration(tier, form, probedSec) {
  const limits = TIERS[tier] ?? TIERS.free;
  const cap = form === "short" ? limits.shortSec : limits.longSec;
  if (probedSec <= cap) return { ok: true, cap };
  const upgrade = Object.entries(TIERS).find(
    ([, l]) => (form === "short" ? l.shortSec : l.longSec) >= probedSec
  );
  return {
    ok: false,
    cap,
    reason: "over-tier-duration",
    upgradeTo: upgrade ? upgrade[0] : null, // null: exceeds every tier
  };
}
