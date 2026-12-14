# Maintenance & sync policy

This repository is maintained as a *reference*, on its own cadence. It is
never a mirror, export, or snapshot of production.

## Cadence

- Review monthly, or after a major production pattern stabilizes.
- Each addition is a fresh write-up of one pattern, not a port of a diff.

## Pre-publish checklist (every release)

1. Secret scan of tree + history: clean.
2. Identifier scan: no production IDs, emails, hostnames beyond the public
   site name, or internal paths.
3. Threshold scan: all numbers are illustrative, none match production.
4. Overlap review: no file is a renamed copy of a production file.
5. Examples run from a clean checkout with placeholder config.
6. Changelog entry states what pattern was added and what was deliberately
   left out.

## Divergence log

Intentional differences from production are recorded here so contributors
don't "fix" them back toward production.

| Area | Reference | Why it differs |
|---|---|---|
| Routes | `/api/example/*` | Production route map stays private |
| Limits/quotas | Round example numbers | Exact thresholds aid abuse tuning |
| Storage keys | Generic prefixes | Key layout is an attack surface |
| Auth | Pattern sketch only | Full auth flow is production-sensitive |
