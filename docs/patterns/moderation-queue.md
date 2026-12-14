# Moderation queue with a human gate

Automated detection, human enforcement:

1. **Intake** — user reports and automated signals land in one queue with
   a receipt id the reporter can quote. Anonymous reporting is allowed
   but rate-limited; reading the queue requires staff auth.
2. **Triage** — items are graded by severity with the evidence attached
   (item id, author, excerpt, signal source). A single weak signal never
   convicts; grades reflect corroboration.
3. **Human gate** — warn / hide / remove / ban are staff decisions. The
   automated layer is read-only: it detects, grades, and drafts, but
   never enforces on its own.
4. **Projection check** — enforcement through the API updates every read
   model (lists, search, counts) in the same operation; editing storage
   directly without updating projections leaves ghosts.
5. **Appeal loop** — the affected user sees what happened, why, and how
   to appeal. A removal without an appeal path is a dead end.

Legitimate use preserved: reporting is open to everyone, creators keep
an appeal path, and enforcement stays proportionate and reviewable.
