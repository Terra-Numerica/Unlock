const { createRoomStore } = require("./roomStore");

const ROOM_IDLE_MS = 10 * 60 * 1000; // a room nobody is connected to for that long is forgotten

// Wires the cooperative rooms (sockets/roomStore.js) to Socket.IO.
//
// Client -> server (each with an acknowledgement `{ ok, ... }` or `{ ok: false, error }`):
//   create-room {pseudo, maxPlayers}, join-room {roomCode, pseudo}, toggle-ready, start-game,
//   rejoin-room {roomCode, playerId} (the lobby, or the game after a reload), game-action {action}, finish-game,
//   set-tool {tool}, phone-state {state}.
// Server -> clients: room-update, game-started, game-action (from another player), phone-state, timer-update,
//   game-over, game-finished.
function registerRoomSockets(io, db) {
  const store = createRoomStore();
  const timers = new Map(); // room code -> setInterval

  const broadcastRoom = (room) => io.to(room.code).emit("room-update", store.publicRoom(room));

  const stopTimer = (code) => {
    clearInterval(timers.get(code));
    timers.delete(code);
  };

  const endGame = (room) => {
    stopTimer(room.code);
    io.to(room.code).emit("game-over");
  };

  const startTimer = (room) => {
    stopTimer(room.code);
    timers.set(
      room.code,
      setInterval(() => {
        const tick = store.tick(room.code);
        if (!tick) return stopTimer(room.code);
        io.to(room.code).emit("timer-update", tick.timeLeft);
        if (tick.over) endGame(room);
      }, 1000),
    );
  };

  // One line for the team in the history, and the games played of every player
  const saveTeamScore = (room) => {
    if (!db) return;
    const { temps, players } = room.result;
    db.serialize(() => {
      db.run(`INSERT INTO game_history (room_code, pseudo, score, temps_secondes) VALUES (?, ?, 0, ?)`, [
        room.code,
        players.join(", "),
        temps,
      ]);
      for (const pseudo of players) {
        db.run(
          `INSERT INTO users (pseudo, score_total, parties_jouees) VALUES (?, 0, 1)
           ON CONFLICT(pseudo) DO UPDATE SET parties_jouees = parties_jouees + 1`,
          [pseudo],
        );
      }
    });
  };

  setInterval(() => {
    for (const code of store.expired(ROOM_IDLE_MS)) {
      stopTimer(code);
      store.remove(code);
      console.log(`Room [${code}] forgotten: nobody connected`);
    }
  }, 60 * 1000).unref();

  io.on("connection", (socket) => {
    // The room and the player this socket speaks for, set by create / join / rejoin
    let current = null; // { code, playerId }

    const bind = (room, player) => {
      current = { code: room.code, playerId: player.id };
      socket.join(room.code);
    };

    // What comes from a client is not trusted: the handlers always get an object and a function to answer, and
    // a message which makes one of them throw is dropped instead of stopping the server.
    const on = (event, handler) =>
      socket.on(event, (...args) => {
        const ack = typeof args.at(-1) === "function" ? args.pop() : () => {};
        const payload = args[0] && typeof args[0] === "object" ? args[0] : {};
        try {
          handler(payload, ack);
        } catch (err) {
          console.error(`Message "${event}" rejected: ${err.message}`);
          ack({ ok: false, error: "bad-request" });
        }
      });

    on("create-room", ({ pseudo, maxPlayers }, ack) => {
      const created = store.create(pseudo, maxPlayers);
      if (created.error) return ack({ ok: false, error: created.error });
      store.attach(created.room.code, created.player.id, socket.id);
      bind(created.room, created.player);
      console.log(`Room created: [${created.room.code}] by ${created.player.pseudo}`);
      ack({ ok: true, roomCode: created.room.code, playerId: created.player.id });
      broadcastRoom(created.room);
    });

    on("join-room", ({ roomCode, pseudo }, ack) => {
      const joined = store.join(String(roomCode ?? "").toUpperCase(), pseudo);
      if (joined.error) return ack({ ok: false, error: joined.error });
      store.attach(joined.room.code, joined.player.id, socket.id);
      bind(joined.room, joined.player);
      console.log(`${joined.player.pseudo} joined room [${joined.room.code}]`);
      ack({ ok: true, roomCode: joined.room.code, playerId: joined.player.id });
      broadcastRoom(joined.room);
    });

    on("rejoin-room", ({ roomCode, playerId }, ack) => {
      const code = String(roomCode ?? "").toUpperCase();
      const attached = store.attach(code, playerId, socket.id);
      if (attached.error) return ack({ ok: false, error: attached.error });
      bind(attached.room, attached.player);
      ack({ ok: true, pseudo: attached.player.pseudo, state: store.snapshot(attached.room) });
      broadcastRoom(attached.room);
    });

    on("toggle-ready", () => {
      if (!current) return;
      const room = store.toggleReady(current.code, current.playerId);
      if (room) broadcastRoom(room);
    });

    on("start-game", (_payload, ack) => {
      if (!current) return ack({ ok: false, error: "unknown-room" });
      const started = store.start(current.code, current.playerId);
      if (started.error) return ack({ ok: false, error: started.error });
      console.log(`Starting game in room [${current.code}]`);
      startTimer(started.room);
      ack({ ok: true });
      io.to(current.code).emit("game-started");
    });

    on("game-action", ({ action }) => {
      if (!current) return;
      const done = store.act(current.code, current.playerId, action);
      if (!done) return;
      if (done.penalty) {
        const room = store.get(current.code);
        io.to(current.code).emit("timer-update", room.timeLeft);
        if (store.checkTimeOut(current.code)) endGame(room);
        return;
      }
      // the teammates are told who did it (not kept in the log)
      socket.to(current.code).emit("game-action", { ...done.action, by: done.by });
    });

    // Ephemeral shared state of the puzzles (not kept in the log): who has which tool open, what is typed
    // on the phone. The teammates get it as it comes; a player who reloads gets the phone back from the state.
    on("set-tool", ({ tool }) => {
      if (!current) return;
      const room = store.setTool(current.code, current.playerId, tool);
      if (room) broadcastRoom(room);
    });

    on("phone-state", ({ state }) => {
      if (!current) return;
      const phone = store.setPhone(current.code, current.playerId, state);
      if (phone) socket.to(current.code).emit("phone-state", phone);
    });

    on("finish-game", (_payload, ack) => {
      if (!current) return ack({ ok: false, error: "unknown-room" });
      const finished = store.finish(current.code, current.playerId);
      if (finished.error) return ack({ ok: false, error: finished.error });
      if (!finished.already) {
        stopTimer(current.code);
        saveTeamScore(finished.room);
        io.to(current.code).emit("game-finished", finished.room.result);
        console.log(`Room [${current.code}] won: ${finished.room.result.temps}s left`);
      }
      ack({ ok: true, result: finished.room.result });
    });

    // The player leaves on purpose (the lobby, or the game: his place is kept, but he has no token any more)
    on("leave-room", () => {
      if (!current) return;
      socket.leave(current.code);
      current = null;
      onLeft(store.detach(socket.id));
    });

    socket.on("disconnect", () => onLeft(store.detach(socket.id)));

    const onLeft = (left) => {
      if (!left) return;
      console.log(`${left.player.pseudo} left room [${left.room.code}]`);
      if (left.room.players.length === 0) {
        stopTimer(left.room.code);
        store.remove(left.room.code);
        console.log(`Room [${left.room.code}] deleted`);
      } else {
        broadcastRoom(left.room);
      }
    };
  });
}

module.exports = { registerRoomSockets };
