// Run: node --test examples/patterns/test/patterns.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { Room } from "../room-presence.mjs";
import { NotificationStore } from "../notification-fanout.mjs";

test("presence is a lease: sweep only after full silence, reconnect resumes seat", () => {
  const room = new Room({ leaseMs: 1000 });
  room.join("host-1", { role: "host" }, 0);
  room.join("guest-1", {}, 0);
  assert.equal(room.count(500), 2); // one missed beat ejects nobody
  room.heartbeat("host-1", 900);
  assert.deepEqual(room.sweep(1500), ["guest-1"]);
  assert.equal(room.count(1500), 1);
  room.join("host-1", { role: "guest" }, 1600); // reconnect keeps host role
  assert.equal(room.roster(1600)[0].role, "host");
});

test("mode gate is server-side, host exempt, refusals carry reasons", () => {
  const room = new Room();
  room.join("h", { role: "host" }, 0);
  room.join("g", {}, 0);
  room.setMode({ chat: "closed", reactions: false });
  assert.deepEqual(room.post("g", "chat", 0), { ok: false, reason: "chat-closed" });
  assert.deepEqual(room.post("g", "reaction", 0), { ok: false, reason: "reactions-off" });
  assert.equal(room.post("h", "chat", 0).ok, true);
  room.setMode({ chat: "slow", reactions: true });
  assert.equal(room.post("g", "chat", 1000).ok, true);
  assert.deepEqual(room.post("g", "chat", 2000), { ok: false, reason: "slow-mode" });
});

test("broadcast reaches only topic subscribers", () => {
  const room = new Room();
  const got = { a: [], b: [] };
  room.join("a", { topics: ["chat"], send: (m) => got.a.push(m) }, 0);
  room.join("b", { topics: ["reactions"], send: (m) => got.b.push(m) }, 0);
  assert.equal(room.broadcast("chat", "hi", 0), 1);
  assert.deepEqual(got.a, ["hi"]);
  assert.deepEqual(got.b, []);
});

test("notifications coalesce, unread is derived, mark-read is idempotent", () => {
  const store = new NotificationStore();
  for (let i = 0; i < 50; i++)
    store.notify("u1", { kind: "like", target: "post-1", actor: `a${i}` }, i);
  store.notify("u1", { kind: "follow", target: "u1", actor: "a9" }, 100);
  assert.equal(store.list("u1").length, 2);
  assert.equal(store.list("u1").find((i) => i.kind === "like").count, 50);
  assert.equal(store.unreadCount("u1"), 2);
  assert.equal(store.markRead("u1", "like:post-1"), 1);
  assert.equal(store.markRead("u1", "like:post-1"), 1); // retry harmless
  store.notify("u1", { kind: "like", target: "post-1", actor: "a7" }, 200);
  assert.equal(store.unreadCount("u1"), 2); // new activity re-opens
  assert.equal(store.markAllRead("u1"), 0);
});

test("backfill does not inflate unread; list is capped", () => {
  const store = new NotificationStore({ cap: 3 });
  store.backfill("u1", [
    { kind: "like", target: "p1", actor: "a" },
    { kind: "like", target: "p2", actor: "b" },
  ], 0);
  assert.equal(store.unreadCount("u1"), 0);
  for (let i = 0; i < 5; i++)
    store.notify("u1", { kind: "like", target: `q${i}`, actor: "a" }, 10 + i);
  assert.equal(store.list("u1").length, 3);
});

import { checkDuration } from "../tiered-durations.mjs";
import { SearchIndex } from "../search-read-model.mjs";

test("tiered durations: per-form caps, upgrade path, probed value decides", () => {
  assert.equal(checkDuration("free", "short", 120).ok, true);
  const over = checkDuration("free", "short", 600);
  assert.equal(over.ok, false);
  assert.equal(over.upgradeTo, "subscriber");
  assert.equal(checkDuration("subscriber", "long", 600).ok, true);
  assert.equal(checkDuration("free", "long", 999999).upgradeTo, null);
  assert.equal(checkDuration("unknown-tier", "short", 60).ok, true);
});

test("search projection: private never appears, deletion is immediate, counts agree", () => {
  const idx = new SearchIndex();
  idx.project("p1", { title: "Icy morning live", tags: ["music"], author: "ana", visibility: "public", updatedAt: 2 });
  idx.project("p2", { title: "Icy secret draft", tags: [], author: "ana", visibility: "private", updatedAt: 3 });
  idx.project("p3", { title: "Morning run", tags: ["icy"], author: "bo", visibility: "public", updatedAt: 1 });
  const r = idx.search("icy");
  assert.equal(r.state, "results");
  assert.equal(r.total, 2);
  assert.deepEqual(r.results.map((x) => x.id), ["p1", "p3"]);
  idx.remove("p1");
  assert.equal(idx.search("icy").total, 1);
  assert.equal(idx.search("nonexistent").state, "empty");
  assert.equal(idx.search("").state, "empty");
});

import { OwnerRegistry } from "../owner-registry.mjs";

test("single owner: second claimant refused, conditional writes skip same value", () => {
  const reg = new OwnerRegistry();
  assert.equal(reg.claim("settings-panel", "settings-module").ok, true);
  const fight = reg.claim("settings-panel", "guard-layer-7");
  assert.equal(fight.ok, false);
  assert.equal(fight.owner, "settings-module");
  let writes = 0;
  const apply = () => writes++;
  assert.equal(reg.writeIfChanged("settings-panel", "theme", "dark", apply), true);
  assert.equal(reg.writeIfChanged("settings-panel", "theme", "dark", apply), false);
  assert.equal(reg.writeIfChanged("settings-panel", "theme", "light", apply), true);
  assert.equal(writes, 2);
  assert.equal(reg.release("settings-panel", "guard-layer-7"), false);
  assert.equal(reg.release("settings-panel", "settings-module"), true);
  assert.equal(reg.claim("settings-panel", "settings-module-v2").ok, true);
});
