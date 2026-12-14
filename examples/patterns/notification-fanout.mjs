// Notification fan-out sketch: coalesce by (recipient, kind, target),
// derive unread from the list, idempotent mark-read.
// Independently written pattern example.

export class NotificationStore {
  constructor({ cap = 100 } = {}) {
    this.cap = cap; // illustrative
    this.byUser = new Map(); // userId -> Map(key -> item)
  }

  // One upsert per (kind, target) no matter how many events arrive.
  notify(userId, { kind, target, actor }, now = Date.now()) {
    if (!this.byUser.has(userId)) this.byUser.set(userId, new Map());
    const box = this.byUser.get(userId);
    const key = `${kind}:${target}`;
    const existing = box.get(key);
    if (existing) {
      existing.count++;
      existing.latestActor = actor;
      existing.updatedAt = now;
      existing.read = false; // new activity re-opens the item
    } else {
      box.set(key, {
        key, kind, target, count: 1,
        latestActor: actor, updatedAt: now, read: false,
      });
    }
    // Cap: drop oldest beyond the cap.
    if (box.size > this.cap) {
      const oldest = [...box.values()].sort((a, b) => a.updatedAt - b.updatedAt);
      for (const item of oldest.slice(0, box.size - this.cap)) box.delete(item.key);
    }
    return box.get(key);
  }

  list(userId) {
    const box = this.byUser.get(userId);
    if (!box) return [];
    return [...box.values()].sort((a, b) => b.updatedAt - a.updatedAt);
  }

  // Derived from the list itself — badge and panel cannot disagree.
  unreadCount(userId) {
    return this.list(userId).filter((i) => !i.read).length;
  }

  markRead(userId, key) {
    const item = this.byUser.get(userId)?.get(key);
    if (item) item.read = true; // idempotent: retrying is harmless
    return this.unreadCount(userId);
  }

  markAllRead(userId) {
    for (const item of this.list(userId)) item.read = true;
    return 0;
  }

  // Historical backfill lands already-read: it must not inflate unread.
  backfill(userId, items, now = Date.now()) {
    for (const { kind, target, actor } of items) {
      const item = this.notify(userId, { kind, target, actor }, now);
      if (item) item.read = true;
    }
    return this.unreadCount(userId);
  }
}
