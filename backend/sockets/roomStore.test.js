import { describe, it, expect } from "vitest";
import { createRoomStore, cleanAction, GAME_TIME_SECONDS } from "./roomStore";

// A room of two players, started
function startedRoom() {
  const store = createRoomStore();
  const { room, player: host } = store.create("Ana", 3);
  const { player: guest } = store.join(room.code, "Leo");
  store.toggleReady(room.code, guest.id);
  expect(store.start(room.code, host.id).error).toBeUndefined();
  return { store, room, host, guest };
}

describe("lobby", () => {
  it("creates a room with a host, and checks the size and the pseudo", () => {
    const store = createRoomStore();
    expect(store.create("Ana", 1).error).toBe("invalid-size");
    expect(store.create("Ana", 8).error).toBe("invalid-size");
    expect(store.create("   ", 3).error).toBe("invalid-pseudo");
    const { room, player } = store.create("  Ana  ", 3);
    expect(room.code).toMatch(/^[A-Z2-9]{6}$/);
    expect(player).toMatchObject({ pseudo: "Ana", isHost: true, ready: true });
  });

  it("refuses a pseudo already taken, a full room, an unknown room", () => {
    const store = createRoomStore();
    const { room } = store.create("Ana", 2);
    expect(store.join(room.code, "Ana").error).toBe("pseudo-taken");
    expect(store.join("NOPE00", "Leo").error).toBe("unknown-room");
    expect(store.join(room.code, "Leo").error).toBeUndefined();
    expect(store.join(room.code, "Sam").error).toBe("room-full");
  });

  it("starts only when the host asks, once another player is ready (the others may be missing or late)", () => {
    const store = createRoomStore();
    const { room, player: host } = store.create("Ana", 4);
    expect(store.start(room.code, host.id).error).toBe("nobody-ready");
    const { player: guest } = store.join(room.code, "Leo");
    store.join(room.code, "Mia");
    expect(store.start(room.code, host.id).error).toBe("nobody-ready");
    store.toggleReady(room.code, guest.id);
    expect(store.start(room.code, guest.id).error).toBe("not-host");
    expect(store.start(room.code, host.id).room.status).toBe("playing");
    expect(store.join(room.code, "Sam").error).toBe("already-started");
  });

  it("removes a player who leaves the lobby, and gives the host to the next one", () => {
    const store = createRoomStore();
    const { room, player: host } = store.create("Ana", 3);
    const { player: guest } = store.join(room.code, "Leo");
    store.attach(room.code, host.id, "s1");
    store.attach(room.code, guest.id, "s2");
    store.detach("s1");
    expect(room.players.map((p) => p.pseudo)).toEqual(["Leo"]);
    expect(room.players[0]).toMatchObject({ isHost: true, ready: true });
  });
});

describe("game", () => {
  it("keeps the place of a player who leaves during the game, and lets him come back", () => {
    const { store, room, guest } = startedRoom();
    store.attach(room.code, guest.id, "s2");
    store.detach("s2");
    expect(room.players).toHaveLength(2);
    expect(room.players.find((p) => p.pseudo === "Leo").connected).toBe(false);
    const back = store.attach(room.code, guest.id, "s3");
    expect(back.player.connected).toBe(true);
    expect(store.attach(room.code, "stranger", "s4").error).toBe("unknown-player");
  });

  it("logs the actions and replays them to a player who comes back", () => {
    const { store, room, host } = startedRoom();
    store.act(room.code, host.id, { type: "visible", id: 5, value: true, from: 1 });
    store.act(room.code, host.id, { type: "flip", id: 5 });
    expect(store.snapshot(room).log).toEqual([
      { type: "visible", id: 5, value: true, from: 1 },
      { type: "flip", id: 5 },
    ]);
  });

  it("accepts a given \"visited\" key only once", () => {
    const { store, room, host, guest } = startedRoom();
    expect(store.act(room.code, host.id, { type: "visited", key: "card5" })).not.toBeNull();
    expect(store.act(room.code, guest.id, { type: "visited", key: "card5" })).toBeNull();
    expect(room.log.filter((a) => a.type === "visited")).toHaveLength(1);
  });

  it("takes a penalty off the time of the team, not below zero, and ends the game", () => {
    const { store, room, host } = startedRoom();
    expect(store.act(room.code, host.id, { type: "penalty", seconds: 300 }).penalty).toBe(true);
    expect(room.timeLeft).toBe(GAME_TIME_SECONDS - 300);
    store.act(room.code, host.id, { type: "penalty", seconds: 1800 });
    store.act(room.code, host.id, { type: "penalty", seconds: 1800 });
    expect(room.timeLeft).toBe(0);
    expect(store.checkTimeOut(room.code)).toBe(true);
    expect(room.status).toBe("over");
    expect(store.act(room.code, host.id, { type: "flip", id: 5 })).toBeNull();
  });

  it("applies a penalty card only once for the team", () => {
    const { store, room, host, guest } = startedRoom();
    expect(store.act(room.code, host.id, { type: "penalty", seconds: 300, key: "malus-7" })).not.toBeNull();
    expect(store.act(room.code, guest.id, { type: "penalty", seconds: 300, key: "malus-7" })).toBeNull();
    expect(room.timeLeft).toBe(GAME_TIME_SECONDS - 300);
  });

  it("counts the seconds and ends the game at zero", () => {
    const { store, room } = startedRoom();
    expect(store.tick(room.code)).toEqual({ timeLeft: GAME_TIME_SECONDS - 1, over: false });
    room.timeLeft = 1;
    expect(store.tick(room.code)).toEqual({ timeLeft: 0, over: true });
    expect(store.tick(room.code)).toBeNull();
  });

  it("finishes only once the final password was found, with the time left of the team", () => {
    const { store, room, host, guest } = startedRoom();
    expect(store.finish(room.code, host.id).error).toBe("not-completed");
    expect(store.act(room.code, guest.id, { type: "complete" })).not.toBeNull();
    expect(store.act(room.code, host.id, { type: "complete" })).toBeNull();
    room.timeLeft = 1234;
    const done = store.finish(room.code, host.id);
    expect(done.room.result).toEqual({ temps: 1234, players: ["Ana", "Leo"] });
    expect(store.finish(room.code, guest.id).already).toBe(true);
  });

  it("ignores the players of other rooms, strangers and unknown actions", () => {
    const { store, room, host } = startedRoom();
    expect(store.act(room.code, "stranger", { type: "flip", id: 5 })).toBeNull();
    expect(store.act("NOPE00", host.id, { type: "flip", id: 5 })).toBeNull();
    expect(store.act(room.code, host.id, { type: "hack" })).toBeNull();
  });

  it("forgets a room nobody has been connected to for a while", () => {
    const { store, room, host, guest } = startedRoom();
    store.attach(room.code, host.id, "s1");
    store.attach(room.code, guest.id, "s2");
    store.detach("s1");
    expect(store.expired(1000)).toEqual([]);
    store.detach("s2");
    expect(store.expired(1000, Date.now() + 5000)).toEqual([room.code]);
  });
});

describe("cleanAction", () => {
  it("keeps only the known actions, with valid values", () => {
    expect(cleanAction({ type: "visible", id: 5, value: true })).toEqual({ type: "visible", id: 5, value: true, from: null });
    expect(cleanAction({ type: "visible", id: "5", value: true })).toBeNull();
    expect(cleanAction({ type: "flipped", id: 5, value: 1 })).toBeNull();
    expect(cleanAction({ type: "penalty", seconds: 60 })).toEqual({ type: "penalty", seconds: 60, key: null });
    expect(cleanAction({ type: "penalty", seconds: -5 })).toBeNull();
    expect(cleanAction({ type: "penalty", seconds: 99999 })).toBeNull();
    expect(cleanAction({ type: "visited", key: "x".repeat(41) })).toBeNull();
    expect(cleanAction(null)).toBeNull();
    expect(cleanAction({ type: "flip", id: 5, extra: "dropped" })).toEqual({ type: "flip", id: 5 });
  });
});
