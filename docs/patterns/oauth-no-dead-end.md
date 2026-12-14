# OAuth without a dead end

Two failure shapes break social login in the wild, and both must end in a
completable loop, not an error page:

1. **The provider returns no usable email** (private email, missing
   permission, field-level refusal). Identity is still proven; only the
   mailbox is unknown. Route the user into a **bind-email loop**: enter an
   email, receive a code, verify, then create/merge the account and sign
   in. The loop is cancellable and resumable.
2. **The login page is framed** (embedded in another app or preview).
   Providers refuse to render inside frames. Detect framing, show the
   provider buttons first with real click states, then swap in place to a
   panel explaining the situation with an "open in a new window" action
   and a way back — neither fully hidden nor double-stacked.

Security invariants:

- Key accounts by the provider's **stable subject id**, never by a mutable
  username or a synthesized placeholder email.
- An **unverified** email from a provider never auto-merges into an
  existing account; merging requires proof of mailbox control. This is
  the account-takeover line.
- A field-level failure (e.g. an email field the app may not read) must
  degrade to "identity known, email unknown", not fail the whole login.
- Errors carry a stage diagnostic the user can screenshot, without
  leaking secrets or provider internals.

Legitimate use preserved: users with private provider emails still sign
in; they just prove a mailbox once.
