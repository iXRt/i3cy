// Realtime room sketch: presence leases, server-side mode gate,
// topic-targeted broadcast. Independently written pattern example.

export class Room {
  constructor({ leaseMs = 30000 } = {}) {
    this.leaseMs = leaseMs; // illustrative
    this.members = new Map(); // id -> { role, topics:Set, lastSeen, send }
    this.mode = { chat: "open", reactions: true }; // open | slow | closed
    this.lastChatAt = new Map();
  }

  join(id, { role = "guest", topics = ["chat"], send = () => {} } = {}, now = Date.now()) {
    const existing = this.members.get(id);
    // Reconnect resumes the seat instead of duplicating the person.
    this.members.set(id, {
      role: existing?.role ?? role,
      topics: new Set(topics),
      send,
      lastSeen: now,
    });
    return this.roster(now);
  }

  heartbeat(id, now = Date.now()) {
    const m = this.members.get(id);
    if (m) m.lastSeen = now;
    return Boolean(m);
  }

  leave(id) {
    this.members.delete(id);
  }

  // Sweep expired leases. A single missed beat never ejects anyone:
  // only a full lease window of silence does.
  sweep(now = Date.now()) {
    const gone = [];
    for (const [id, m] of this.members) {
      if (now - m.lastSeen > this.leaseMs) {
        this.members.delete(id);
        gone.push(id);
      }
    }
    return gone;
  }

  roster(now = Date.now()) {
    this.sweep(now);
    return [...this.members.entries()].map(([id, m]) => ({ id, role: m.role }));
  }

  count(now = Date.now()) {
    return this.roster(now).length;
  }

  setMode(patch) {
    Object.assign(this.mode, patch);
  }

  // Mode gate, enforced here — never only hidden in the UI.
  // Returns { ok } or { ok:false, reason } the client can display.
  post(id, kind, now = Date.now()) {
    const m = this.members.get(id);
    if (!m) return { ok: false, reason: "not-in-room" };
    if (kind === "chat") {
      if (this.mode.chat === "closed" && m.role !== "host")
        return { ok: false, reason: "chat-closed" };
      if (this.mode.chat === "slow" && m.role !== "host") {
        const last = this.lastChatAt.get(id);
        if (last !== undefined && now - last < 5000)
          return { ok: false, reason: "slow-mode" }; // illustrative
      }
      this.lastChatAt.set(id, now);
    }
    if (kind === "reaction" && !this.mode.reactions && m.role !== "host")
      return { ok: false, reason: "reactions-off" };
    return { ok: true };
  }

  // Broadcast only to sockets subscribed to the topic.
  broadcast(topic, message, now = Date.now()) {
    this.sweep(now);
    let delivered = 0;
    for (const m of this.members.values()) {
      if (m.topics.has(topic)) {
        m.send(message);
        delivered++;
      }
    }
    return delivered;
  }
}
