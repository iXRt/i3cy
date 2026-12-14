# Search read models

Search over a KV-backed platform fails two ways: scanning everything per
query (slow, quota-hungry) or indexing everything on every write (write
amplification). The middle path is a maintained read model:

- **Project on write, in the same operation.** When a post/video/profile
  changes, update its search projection (title, tags, author display,
  visibility, timestamps) in the same code path that writes the source.
  A projection updated "later, by a job" drifts; a projection updated
  elsewhere leaves ghosts after deletion.
- **Visibility is inside the projection.** Search filters by the
  projection's visibility field, and the result click re-checks the
  source. Private items never appear, not even as titles — a title leak
  is a leak.
- **Tokenize simply, rank honestly.** Lowercase, split, strip
  punctuation; prefix match on tokens; rank by recency within relevance
  bands. State the ranking in the UI's empty/loading copy only if it
  helps; never show fake "results" while loading.
- **Three states, never contradictory.** Loading, empty ("no matches
  for X" + suggestions), and error (in-block overlay + retry) are
  mutually exclusive. Showing an error block above a populated result
  list — or "no matches" beside a load-more button — destroys trust in
  all three.
- **Counts agree with lists.** Result counts derive from the same
  projection query that produced the list, like unread counts derive
  from the notification list.
- **Deletion is projection-first.** Remove/hide the projection in the
  enforcement operation itself (see `moderation-queue.md`); storage
  cleanup can lag, visibility cannot.

Runnable sketch: `examples/patterns/search-read-model.mjs`.

Legitimate use preserved: everything public is findable; only
non-public content is unsearchable, including its metadata.
