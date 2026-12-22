// Single-owner registry sketch: one owner per component, conditional
// writes by default. Independently written pattern example.

export class OwnerRegistry {
  constructor() {
    this.owners = new Map(); // component -> ownerId
    this.lastWritten = new Map(); // `${component}:${key}` -> value
  }

  // Claiming a component twice is the bug this prevents: the second
  // claimant must migrate its behavior into the owner instead.
  claim(component, ownerId) {
    const existing = this.owners.get(component);
    if (existing && existing !== ownerId) {
      return { ok: false, reason: "already-owned", owner: existing };
    }
    this.owners.set(component, ownerId);
    return { ok: true };
  }

  release(component, ownerId) {
    if (this.owners.get(component) === ownerId) {
      this.owners.delete(component);
      for (const key of this.lastWritten.keys()) {
        if (key.startsWith(component + ":")) this.lastWritten.delete(key);
      }
      return true;
    }
    return false;
  }

  // Write only on change: same-value writes trigger observers and
  // remount loops that eat clicks. Returns true if a write happened.
  writeIfChanged(component, key, value, apply) {
    const slot = `${component}:${key}`;
    if (this.lastWritten.get(slot) === value) return false;
    this.lastWritten.set(slot, value);
    apply(value);
    return true;
  }
}
