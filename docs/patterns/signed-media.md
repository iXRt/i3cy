# Signed, expiring media links

Uploaded media must never sit behind a permanent, unauthenticated URL: a
leaked link would be a permanent download of the original file.

Pattern:

- Bytes live in object storage with no public route.
- The API issues a short-lived HMAC link binding **item id + visibility +
  expiry**. Changing any field invalidates the signature, so a link for a
  private item cannot be widened, and an expired link cannot be extended.
- Verification is constant-time and happens before any byte is served;
  unknown items return the same response as forbidden ones where that
  distinction would leak existence.
- When visibility changes, old links die with the next verification
  because visibility is inside the signature, not beside it.
- Session tokens never ride in media URLs (they leak into logs and
  referrers); the signed link is the whole credential, and it expires.

Runnable sketch: `issueSignedLink` / `verifySignedLink` in
`examples/worker/src/index.js`, covered by `examples/worker/test/`.

Legitimate use preserved: sharing still works — the share action mints a
fresh link at share time instead of reusing a permanent one.
