# External embeds without proxying bytes

Creators paste links from video and music platforms. Two lanes:

- **Official embed lane** — where a platform offers a sanctioned embed,
  render its player in a sandboxed frame with a strict `allow` list and
  lazy loading. The platform serves its own bytes; you store only the
  reference (provider + id).
- **Link-card lane** — where embedding is not sanctioned, render a rich
  link card (see `link-preview.md`) that opens the original. Never
  scrape, re-host, or proxy another platform's media bytes.

Adapter shape: one small module per provider exposing
`match(url) -> id | null` and `embedUrl(id)`, so adding a provider is an
addition, not a rewrite. A provider that only exposes metadata gets a
metadata card, honestly labeled — not a fake player.

Legitimate use preserved: creators can reference work from anywhere;
only unsanctioned byte-copying is refused.
