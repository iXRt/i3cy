# Security model & sanitization rules

## Principle

Publish patterns, not production. A reference that mirrors production
exactly hands attackers a free audit of the live system. Every item below
is a hard rule for anything entering this repository.

## Never publish

- Secrets, tokens, keys (including public-site keys tied to production),
  account/zone/namespace/database identifiers, admin addresses or emails
- Exact production route maps, internal endpoint names, or admin paths
- Exact production thresholds: rate limits, quotas, unlock rules, TTLs,
  moderation triggers — publish the *shape* of the rule with example numbers
- Production data shapes verbatim (key prefixes, record schemas); rename
  and reshape examples
- Operational detail: deployment windows, backup locations, patrol cadence,
  known-unfixed issue lists

## Always do

- Rewrite, don't copy: fresh code expressing the same pattern, different
  names and structure, reviewed against production only for *absence* of
  overlap in sensitive detail
- Placeholder configuration (`example.com`, `YOUR_KV_ID`) everywhere
- Secret-scan the tree and full history before every publish
- Delay: a pattern is published only after the production version is stable
  and any related hardening has landed
- State, for each published hardening pattern, which legitimate use it does
  not affect

## Reporting

Security reports about the live site go through the site's own report page,
not public issues here. Issues in this repo are for the reference code only.
