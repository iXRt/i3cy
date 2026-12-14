# Realtime rooms: presence, modes, targeted broadcast

One Durable Object per room is the natural shape on Workers: the room's
state (roster, mode, recent messages) lives with the room, and every
participant talks to the same single-threaded authority. Patterns that
keep rooms correct under real network conditions:

## Presence is a lease, not a fact

- Joining grants a **lease** renewed by heartbeat. A participant who
  stops renewing is swept after a grace window — but a single missed
  beat, a backgrounded phone, or a list-page refresh must never kill a
  room or eject its host. Liveness inputs must be things the shipped
  client actually sends; a freshness rule fed by a heartbeat nobody
  emits degenerates into "rooms die at random".
- Roster and counts are derived from live leases at read time, so every
  client sees the same number at the same moment instead of each
  client's stale guess.
- Reconnect is a first-class path: rejoining with the same identity
  resumes the seat (role, mute state) instead of duplicating the person.

## Modes are enforced server-side

- Room modes (chat open / slow / closed, reactions on/off, who may speak)
  are checked in the room object on every message, not hidden in the UI.
  A client that ignores the mode gets a visible refusal with a reason.
- Mode linkages are explicit product rules, stated in one place — e.g.
  whether slow mode also throttles reactions, and whether the host is
  exempt. Whatever the rule, the server is its only enforcer.
- Rate limits are **per participant**, never one shared bucket for the
  whole platform: a shared bucket lets one busy room (or one abuser)
  throttle everyone else's reads.

## Broadcast to the interested, not to everyone

- Subscribers declare topics (chat, reactions, roster, stage). A message
  goes only to sockets subscribed to its topic.
- Slow consumers are dropped or degraded (skip ephemeral frames like
  reactions/presence deltas) rather than buffering unboundedly or
  blocking the room. Durable messages (chat) and ephemeral ones
  (reactions, typing) have different delivery contracts — say so.
- Media (audio/video) never transits the room object; it only carries
  signaling and state. Rendering and capture stay on the device, with an
  honest degraded form for devices that cannot.

## Entry is a loop, not a trap

- Deep links survive login: an unauthenticated visitor's destination is
  kept session-scoped, consumed after sign-in, and scrubbed from the
  address bar once inside.
- A manual "join by link" entry exists beside the list, and a bare room
  id that cannot be located says so honestly instead of failing silent.

Runnable sketch: `examples/patterns/room-presence.mjs` (leases, sweep,
mode gate, topic broadcast) with tests.

Legitimate use preserved: anyone can host and join; only mode violations
and dead leases are refused, visibly.
