const { recordGame, leaderboard } = require("../db/init");
const { GAME_TIME_SECONDS } = require("../sockets/roomStore");

// Same characters and length as the nickname field of the home page
const PSEUDO = /^[\p{L}\p{N} -]{1,15}$/u;

function registerScoreRoutes(app, db) {
  app.post("/api/save-score", (req, res) => {
    // Only a solo game is sent here (the server itself saves the games of the teams). The values can still be
    // made up by the sender: this only keeps out what no game can produce.
    const { pseudo, temps } = req.body || {};
    const validTime = Number.isInteger(temps) && temps >= 0 && temps <= GAME_TIME_SECONDS;
    if (typeof pseudo !== "string" || !PSEUDO.test(pseudo.trim()) || !validTime) {
      return res.status(400).json({ error: "invalid-score" });
    }
    const name = pseudo.trim();

    try {
      recordGame(db, { roomCode: "SOLO", players: [name], temps });
    } catch (err) {
      console.error("Score not saved:", err.message);
      return res.status(500).json({ error: "database" });
    }
    res.json({ success: true });
  });

  app.get("/api/leaderboard", (req, res) => {
    try {
      res.json(leaderboard(db));
    } catch (err) {
      console.error("Leaderboard not read:", err.message);
      res.status(500).json({ error: "database" });
    }
  });
}

module.exports = { registerScoreRoutes };
