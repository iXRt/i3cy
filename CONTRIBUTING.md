# Contributing

This repository publishes **patterns, not production**. Contributions are
welcome under the same rule that governs the maintainers:

1. **Write fresh.** Do not paste code from any production system — ours or
   anyone else's. Express the pattern in your own structure and naming.
2. **No real identifiers.** Placeholder config only (`example.com`,
   `YOUR_KV_ID`). No keys, account ids, admin addresses, or exact
   production thresholds, routes, or data shapes.
3. **State the legitimate use.** Every hardening pattern says which
   legitimate use it does *not* affect. Security that only blocks is
   half a design.
4. **Examples must run.** New example code ships with a test
   (`node --test`) and passes `node scripts/scan.mjs`.
5. **Honest states.** UI examples cover loading / empty / error /
   not-enabled / success, bilingual copy, and accessibility labels.

Security issues in the *live site* do not belong in public issues here;
use the site's own report page. Security issues in this reference code
can be reported as issues, without exploit detail against any live system.
