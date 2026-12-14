# Security policy

- This repository is a sanitized reference implementation. It contains no
  production code, credentials, identifiers, or operational detail, by
  design (see `docs/SECURITY_MODEL.md`).
- Reports about the live site: use the site's report page, not GitHub
  issues. Please do not post exploit detail against a live system here.
- Reports about this reference code: open an issue describing the flaw in
  the pattern or example. Fixes land as pattern corrections with tests.
- Before every publish, maintainers run `node scripts/scan.mjs` plus the
  checklist in `docs/SYNC_POLICY.md`.
