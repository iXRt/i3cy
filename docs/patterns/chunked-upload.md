# Chunked large uploads

Large media should not transit the API worker. Pattern:

1. The API authorizes an upload session (quota, type, duration tier
   checked server-side) and returns a session id.
2. The client uploads chunks **directly to object storage** under that
   session, with per-chunk checksums and resumable state, so a dropped
   connection resumes instead of restarting.
3. Completion is a server call that verifies the assembled object
   (size, checksum, media probe) before it becomes visible; an
   unverified object is never listed or served.
4. Abandoned sessions expire and their chunks are reaped; quota is
   charged on verified completion, not on attempt.
5. Playback uses signed links (`signed-media.md`) and, where codecs
   differ across devices, capability-based source selection: offer the
   original plus a widely-decodable rendition, let the device pick.

Duration/size tiers are a product decision; enforce them server-side and
state them in the UI before the upload starts, not after it fails.

Legitimate use preserved: large legitimate uploads get resumability;
only unverified or over-tier objects are refused visibility.
