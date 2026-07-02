function registerRoomSockets(io) {
  const rooms = {};
  const sessionScores = {};

  io.on("connection", (socket) => {
    console.log(`Nouveau socket connecté : ${socket.id}`);

    socket.on("create-room", ({ roomCode, pseudo, maxPlayers }) => {
      rooms[roomCode] = {
        maxPlayers,
        players: [{ id: socket.id, pseudo, ready: true, isHost: true }],
      };
      socket.join(roomCode);
      console.log(`Room créée : [${roomCode}] par ${pseudo}`);
      io.to(roomCode).emit("room-update", {
        players: rooms[roomCode].players,
        maxPlayers: rooms[roomCode].maxPlayers,
      });
    });

    socket.on("join-room", ({ roomCode, pseudo }) => {
      const room = rooms[roomCode];
      if (room && room.players.length < room.maxPlayers) {
        if (room.players.some((p) => p.pseudo === pseudo)) {
          socket.emit("error", "Pseudo déjà utilisé");
          return;
        }
        room.players.push({ id: socket.id, pseudo, ready: false, isHost: false });
        socket.join(roomCode);
        console.log(`${pseudo} a rejoint la room [${roomCode}]`);
        io.to(roomCode).emit("room-update", {
          players: room.players,
          maxPlayers: room.maxPlayers,
        });
      } else {
        socket.emit("error", "Room pleine ou inexistante");
      }
    });

    socket.on("toggle-ready", ({ roomCode, pseudo }) => {
      const room = rooms[roomCode];
      if (room) {
        const player = room.players.find((p) => p.pseudo === pseudo);
        if (player) {
          player.ready = !player.ready;
          console.log(
            `Statut : ${pseudo} est ${player.ready ? "PRÊT" : "PAS PRÊT"}`,
          );
          io.to(roomCode).emit("room-update", {
            players: room.players,
            maxPlayers: room.maxPlayers,
          });
        }
      }
    });

    socket.on("start-game", (roomCode) => {
      console.log(`Lancement du jeu dans la room [${roomCode}]`);
      io.to(roomCode).emit("game-started");
    });

    socket.on("disconnect", () => {
      for (const code in rooms) {
        const playerIndex = rooms[code].players.findIndex(
          (p) => p.id === socket.id,
        );
        if (playerIndex !== -1) {
          const player = rooms[code].players[playerIndex];
          rooms[code].players.splice(playerIndex, 1);
          console.log(`${player.pseudo} a quitté la room [${code}]`);

          if (rooms[code].players.length === 0) {
            delete rooms[code];
            console.log(`Room [${code}] supprimée`);
          } else {
            io.to(code).emit("room-update", {
              players: rooms[code].players,
              maxPlayers: rooms[code].maxPlayers,
            });
          }
          break;
        }
      }
    });

    socket.on("submit-multi-score", ({ roomCode, pseudo, temps }) => {
      if (!sessionScores[roomCode]) {
        sessionScores[roomCode] = [];
      }
      if (!sessionScores[roomCode].find((p) => p.pseudo === pseudo)) {
        sessionScores[roomCode].push({ pseudo, temps });
      }
      const ranked = [...sessionScores[roomCode]].sort(
        (a, b) => b.temps - a.temps,
      );
      io.to(roomCode).emit("session-ranking-update", ranked);
      console.log(`Score reçu dans [${roomCode}] : ${pseudo} (${temps}s)`);
    });
  });
}

module.exports = { registerRoomSockets };
