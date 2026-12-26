// Cooperative game rooms: a room is a team that plays one shared game. The state of the rooms is kept in memory
// (one server instance), and this module knows nothing about sockets: sockets/rooms.js wires it to Socket.IO.
//
// The server does not know the rules of the game. It keeps what the team shares:
//  - the list of players (a player is identified by a token, so that he can come back after a reload);
//  - the ordered log of the actions the players did on the board (replayed by a player who comes back);
//  - the chronometer, the penalties, and the end of the game.
const crypto = require("crypto");

const GAME_TIME_SECONDS = 60 * 60;
const MIN_PLAYERS = 2;
const MAX_PLAYERS = 7;
const MAX_PSEUDO_LENGTH = 15;
const MAX_LOG_SIZE = 5000;
const MAX_PENALTY_SECONDS = 30 * 60;
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const isId = (value) => Number.isInteger(value) && value >= 0 && value < 1000;

// What a player may send. Every action is checked here, since the clients are not trusted.
function cleanAction(action) {
  if (!action || typeof action !== "object") return null;
  switch (action.type) {
    case "visible":
      if (!isId(action.id) || typeof action.value !== "boolean") return null;
      return {
        type: "visible",
        id: action.id,
        value: action.value,
        from: isId(action.from) ? action.from : null,
      };
    case "flipped":
      if (!isId(action.id) || typeof action.value !== "boolean") return null;
      return { type: "flipped", id: action.id, value: action.value };
    case "flip":
      return isId(action.id) ? { type: "flip", id: action.id } : null;
    case "visited":
      return typeof action.key === "string" && action.key.length > 0 && action.key.length <= 40
        ? { type: "visited", key: action.key }
        : null;
    case "penalty":
      return Number.isInteger(action.seconds) && action.seconds > 0 && action.seconds <= MAX_PENALTY_SECONDS
        ? {
            type: "penalty",
            seconds: action.seconds,
            // a penalty that must strike the team only once (a penalty card), whoever clicked it
            key: typeof action.key === "string" && action.key.length <= 40 ? action.key : null,
          }
        : null;
    case "complete":
      return { type: "complete" };
    default:
      return null;
  }
}

const TOOLS = ["phone", "morse"];

// What is typed on the phone: the letters confirmed, the letter being chosen, and the key pressed last
function cleanPhone(raw) {
  if (!raw || typeof raw !== "object") return null;
  const input = typeof raw.input === "string" ? raw.input.slice(0, 40) : "";
  const temp = typeof raw.temp === "string" ? raw.temp.slice(0, 1) : "";
  const lastKey = typeof raw.lastKey === "string" && raw.lastKey.length === 1 ? raw.lastKey : null;
  const count = Number.isInteger(raw.count) && raw.count >= 0 && raw.count <= 1000 ? raw.count : 0;
  return { input, temp, lastKey, count };
}

function cleanPseudo(pseudo) {
  const text = String(pseudo ?? "").trim().slice(0, MAX_PSEUDO_LENGTH);
  return text.length > 0 ? text : null;
}

function createRoomStore() {
  const rooms = new Map();

  const newCode = () => {
    for (;;) {
      let code = "";
      for (let i = 0; i < 6; i++) code += CODE_ALPHABET[crypto.randomInt(CODE_ALPHABET.length)];
      if (!rooms.has(code)) return code;
    }
  };

  const publicPlayers = (room) =>
    room.players.map(({ pseudo, ready, isHost, connected, tool }) => ({ pseudo, ready, isHost, connected, tool: tool || null }));

  const publicRoom = (room) => ({
    players: publicPlayers(room),
    maxPlayers: room.maxPlayers,
    status: room.status,
  });

  const findPlayer = (room, playerId) => room.players.find((p) => p.id === playerId);

  return {
    get: (code) => rooms.get(code),
    publicRoom,

    create(pseudoInput, maxPlayersInput) {
      const pseudo = cleanPseudo(pseudoInput);
      const maxPlayers = Number(maxPlayersInput);
      if (!pseudo) return { error: "invalid-pseudo" };
      if (!Number.isInteger(maxPlayers) || maxPlayers < MIN_PLAYERS || maxPlayers > MAX_PLAYERS) {
        return { error: "invalid-size" };
      }
      const code = newCode();
      const player = { id: crypto.randomUUID(), pseudo, ready: true, isHost: true, connected: true, socketId: null };
      const room = {
        code,
        maxPlayers,
        status: "lobby", // lobby | playing | won | over
        players: [player],
        log: [],
        visited: new Set(),
        timeLeft: GAME_TIME_SECONDS,
        completed: false,
        penaltyKeys: new Set(),
        phone: null, // what is typed on the phone of the team (shared live, not part of the log)
        result: null,
        emptySince: null,
      };
      rooms.set(code, room);
      return { room, player };
    },

    join(code, pseudoInput) {
      const room = rooms.get(code);
      const pseudo = cleanPseudo(pseudoInput);
      if (!room) return { error: "unknown-room" };
      if (!pseudo) return { error: "invalid-pseudo" };
      if (room.status !== "lobby") return { error: "already-started" };
      if (room.players.length >= room.maxPlayers) return { error: "room-full" };
      if (room.players.some((p) => p.pseudo === pseudo)) return { error: "pseudo-taken" };
      const player = { id: crypto.randomUUID(), pseudo, ready: false, isHost: false, connected: true, socketId: null };
      room.players.push(player);
      return { room, player };
    },

    toggleReady(code, playerId) {
      const room = rooms.get(code);
      const player = room && findPlayer(room, playerId);
      if (!player || room.status !== "lobby" || player.isHost) return null;
      player.ready = !player.ready;
      return room;
    },

    start(code, playerId) {
      const room = rooms.get(code);
      const player = room && findPlayer(room, playerId);
      if (!player) return { error: "unknown-room" };
      if (!player.isHost) return { error: "not-host" };
      if (room.status !== "lobby") return { error: "already-started" };
      // One other player at least must be ready; the others may be missing or late, the host decides
      if (room.players.length < MIN_PLAYERS || !room.players.some((p) => !p.isHost && p.ready)) {
        return { error: "nobody-ready" };
      }
      room.status = "playing";
      room.timeLeft = GAME_TIME_SECONDS;
      return { room };
    },

    // A socket (re)joins a room as a known player. Returns what the client needs to rebuild the game.
    attach(code, playerId, socketId) {
      const room = rooms.get(code);
      const player = room && findPlayer(room, playerId);
      if (!player) return { error: "unknown-player" };
      player.socketId = socketId;
      player.connected = true;
      room.emptySince = null;
      return { room, player };
    },

    // A socket is gone. In the lobby the player leaves; during the game he keeps his place and can come back.
    detach(socketId) {
      for (const room of rooms.values()) {
        const index = room.players.findIndex((p) => p.socketId === socketId);
        if (index === -1) continue;
        const player = room.players[index];
        player.socketId = null;
        player.connected = false;
        player.tool = null;
        if (room.status === "lobby") {
          room.players.splice(index, 1);
          if (player.isHost && room.players.length > 0) {
            room.players[0].isHost = true;
            room.players[0].ready = true;
          }
        }
        if (!room.players.some((p) => p.connected)) room.emptySince = Date.now();
        return { room, player };
      }
      return null;
    },

    remove(code) {
      rooms.delete(code);
    },

    // The tool (puzzle window) a player has open, shown to the teammates: "phone", "morse" or null
    setTool(code, playerId, tool) {
      const room = rooms.get(code);
      const player = room && findPlayer(room, playerId);
      if (!player || room.status !== "playing") return null;
      player.tool = TOOLS.includes(tool) ? tool : null;
      return room;
    },

    // The content of the phone, typed by any player. Returns the clean state to send to the others, or null.
    setPhone(code, playerId, raw) {
      const room = rooms.get(code);
      if (!room || room.status !== "playing" || !findPlayer(room, playerId)) return null;
      room.phone = cleanPhone(raw);
      return room.phone;
    },

    // An action of a player on the board. Returns what must be sent to the other players, or null.
    act(code, playerId, rawAction) {
      const room = rooms.get(code);
      if (!room || room.status !== "playing" || !findPlayer(room, playerId)) return null;
      const action = cleanAction(rawAction);
      if (!action) return null;
      if (action.type === "penalty") {
        if (action.key) {
          if (room.penaltyKeys.has(action.key)) return null;
          room.penaltyKeys.add(action.key);
        }
        room.timeLeft = Math.max(0, room.timeLeft - action.seconds);
        return { action, penalty: true };
      }
      if (action.type === "visited") {
        // first come, first served: the second player who does the same thing is ignored
        if (room.visited.has(action.key)) return null;
        room.visited.add(action.key);
      }
      if (action.type === "complete") {
        if (room.completed) return null;
        room.completed = true;
      }
      if (room.log.length < MAX_LOG_SIZE) room.log.push(action);
      return { action, by: findPlayer(room, playerId).pseudo };
    },

    // One second of the chronometer. Returns the time left, and whether the game is over.
    tick(code) {
      const room = rooms.get(code);
      if (!room || room.status !== "playing") return null;
      room.timeLeft = Math.max(0, room.timeLeft - 1);
      if (room.timeLeft === 0) room.status = "over";
      return { timeLeft: room.timeLeft, over: room.status === "over" };
    },

    // Time was taken off by a penalty: the game may be over.
    checkTimeOut(code) {
      const room = rooms.get(code);
      if (!room || room.status !== "playing" || room.timeLeft > 0) return false;
      room.status = "over";
      return true;
    },

    // The team ends the game once the final password was found.
    finish(code, playerId) {
      const room = rooms.get(code);
      if (!room || !findPlayer(room, playerId)) return { error: "unknown-room" };
      if (room.status === "won") return { room, already: true };
      if (room.status !== "playing") return { error: "not-playing" };
      if (!room.completed) return { error: "not-completed" };
      room.status = "won";
      room.result = {
        temps: room.timeLeft,
        players: room.players.map((p) => p.pseudo),
      };
      return { room };
    },

    // What a player who comes back needs
    snapshot(room) {
      return {
        ...publicRoom(room),
        log: room.log,
        phone: room.phone,
        timeLeft: room.timeLeft,
        completed: room.completed,
        result: room.result,
      };
    },

    // Rooms left without any connected player for a while
    expired(maxIdleMs, now = Date.now()) {
      return [...rooms.values()].filter((r) => r.emptySince !== null && now - r.emptySince > maxIdleMs).map((r) => r.code);
    },
  };
}

module.exports = {
  createRoomStore,
  cleanAction,
  GAME_TIME_SECONDS,
  MIN_PLAYERS,
  MAX_PLAYERS,
};
