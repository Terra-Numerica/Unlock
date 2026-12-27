import { describe, it, expect, afterEach } from "vitest";
import http from "node:http";
import { Server } from "socket.io";
import { io as connect } from "socket.io-client";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { registerRoomSockets } = require("./rooms");
const { createDatabase } = require("../db/init");

// Real sockets on a random port: two players of a team, from the lobby to the victory.
let server, io, clients = [];

async function setup(db = null) {
  server = http.createServer();
  io = new Server(server);
  registerRoomSockets(io, db);
  await new Promise((resolve) => server.listen(0, resolve));
  return `http://localhost:${server.address().port}`;
}

const client = (url) => {
  const socket = connect(url, { transports: ["websocket"], forceNew: true });
  clients.push(socket);
  return socket;
};
const ask = (socket, event, payload) => new Promise((resolve) => socket.emit(event, payload, resolve));
const next = (socket, event) => new Promise((resolve) => socket.once(event, resolve));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

afterEach(async () => {
  clients.forEach((c) => c.close());
  clients = [];
  io?.close();
  await new Promise((resolve) => server?.close(resolve));
});

describe("cooperative room, with sockets", () => {
  it("survives malformed messages", async () => {
    const url = await setup();
    const bad = client(url);
    const events = ["create-room", "join-room", "rejoin-room", "game-action", "set-tool", "phone-state", "finish-game"];
    for (const event of events) {
      bad.emit(event, null);
      bad.emit(event, "text", "not a function");
    }
    expect((await ask(bad, "create-room", { pseudo: { toString: 1 }, maxPlayers: 2 })).ok).toBe(false);
    expect((await ask(bad, "create-room", { pseudo: "Ana", maxPlayers: 2 })).ok).toBe(true);
  });

  it("shares the actions, the penalties and the victory of the team", async () => {
    const db = createDatabase(":memory:");
    const url = await setup(db);
    const ana = client(url);
    const leo = client(url);

    const created = await ask(ana, "create-room", { pseudo: "Ana", maxPlayers: 3 });
    expect(created.ok).toBe(true);
    const joined = await ask(leo, "join-room", { roomCode: created.roomCode.toLowerCase(), pseudo: "Leo" });
    expect(joined.ok).toBe(true);

    expect((await ask(ana, "start-game")).error).toBe("nobody-ready");
    leo.emit("toggle-ready");
    await wait(50);

    const started = Promise.all([next(ana, "game-started"), next(leo, "game-started")]);
    expect((await ask(ana, "start-game")).ok).toBe(true);
    await started;

    // an action of Ana reaches Leo, not Ana herself
    const received = next(leo, "game-action");
    let echoed = false;
    ana.once("game-action", () => (echoed = true));
    ana.emit("game-action", { action: { type: "visible", id: 5, value: true, from: 1 } });
    expect(await received).toEqual({ type: "visible", id: 5, value: true, from: 1, by: "Ana" });
    await wait(50);
    expect(echoed).toBe(false);

    // the same "visited" key from the other player is dropped
    ana.emit("game-action", { action: { type: "visited", key: "card5" } });
    await next(leo, "game-action");
    let duplicate = false;
    ana.once("game-action", () => (duplicate = true));
    leo.emit("game-action", { action: { type: "visited", key: "card5" } });
    await wait(100);
    expect(duplicate).toBe(false);

    // a penalty is applied by the server and the new time goes to everybody
    const times = Promise.all([next(ana, "timer-update"), next(leo, "timer-update")]);
    leo.emit("game-action", { action: { type: "penalty", seconds: 300 } });
    const [a, l] = await times;
    expect(a).toBeLessThanOrEqual(3600 - 300);
    expect(l).toBe(a);

    // Leo reloads the page: a new socket, the same player, and the log is replayed
    leo.close();
    await wait(50);
    const leo2 = client(url);
    const back = await ask(leo2, "rejoin-room", { roomCode: created.roomCode, playerId: joined.playerId });
    expect(back.ok).toBe(true);
    expect(back.state.status).toBe("playing");
    expect(back.state.log.map((x) => x.type)).toEqual(["visible", "visited"]);
    expect(back.state.timeLeft).toBeLessThanOrEqual(3600 - 300);

    // the team finishes: everybody is told, and one line is written for the team
    expect((await ask(ana, "finish-game")).error).toBe("not-completed");
    ana.emit("game-action", { action: { type: "complete" } });
    await next(leo2, "game-action");
    const finished = Promise.all([next(ana, "game-finished"), next(leo2, "game-finished")]);
    expect((await ask(leo2, "finish-game")).ok).toBe(true);
    const [result] = await finished;
    expect(result.players).toEqual(["Ana", "Leo"]);
    const history = db.prepare("SELECT pseudo, room_code FROM game_history").all();
    expect(history).toEqual([{ pseudo: "Ana, Leo", room_code: created.roomCode }]);
    expect(db.prepare("SELECT pseudo, parties_jouees FROM users ORDER BY pseudo").all()).toEqual([
      { pseudo: "Ana", parties_jouees: 1 },
      { pseudo: "Leo", parties_jouees: 1 },
    ]);
  });

  it("shares the phone live and shows who has a tool open", async () => {
    const url = await setup();
    const ana = client(url);
    const leo = client(url);
    const created = await ask(ana, "create-room", { pseudo: "Ana", maxPlayers: 2 });
    const joined = await ask(leo, "join-room", { roomCode: created.roomCode, pseudo: "Leo" });
    leo.emit("toggle-ready");
    await wait(50);
    await ask(ana, "start-game");

    // the tool open on the screen of Ana is told to everybody
    const update = next(leo, "room-update");
    ana.emit("set-tool", { tool: "phone" });
    expect((await update).players.find((p) => p.pseudo === "Ana").tool).toBe("phone");

    // what Ana types reaches Leo only, cleaned
    const phone = next(leo, "phone-state");
    let echoed = false;
    ana.once("phone-state", () => (echoed = true));
    ana.emit("phone-state", { state: { input: "LU", temp: "N", lastKey: "6", count: 1, junk: 1 } });
    expect(await phone).toEqual({ input: "LU", temp: "N", lastKey: "6", count: 1 });
    await wait(50);
    expect(echoed).toBe(false);

    // Leo reloads: he gets the phone back with the state of the room
    leo.close();
    const back = client(url);
    const res = await ask(back, "rejoin-room", { roomCode: created.roomCode, playerId: joined.playerId });
    expect(res.state.phone).toEqual({ input: "LU", temp: "N", lastKey: "6", count: 1 });

    // a tool that does not exist is ignored
    const none = next(back, "room-update");
    ana.emit("set-tool", { tool: "nope" });
    expect((await none).players.find((p) => p.pseudo === "Ana").tool).toBe(null);
  });

  it("refuses to rejoin with a wrong token", async () => {
    const url = await setup();
    const ana = client(url);
    const created = await ask(ana, "create-room", { pseudo: "Ana", maxPlayers: 2 });
    const stranger = client(url);
    expect((await ask(stranger, "rejoin-room", { roomCode: created.roomCode, playerId: "nope" })).ok).toBe(false);
  });
});
