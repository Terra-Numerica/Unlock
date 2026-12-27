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

    db.serialize(() => {
      db.run(
        `INSERT INTO game_history (room_code, pseudo, score, temps_secondes) VALUES ('SOLO', ?, 0, ?)`,
        [name, temps],
      );

      db.run(
        `INSERT INTO users (pseudo, score_total, parties_jouees) VALUES (?, 0, 1)
                ON CONFLICT(pseudo) DO UPDATE SET 
                score_total = score_total + excluded.score_total,
                parties_jouees = parties_jouees + 1`,
        [name],
        (err) => {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ success: true });
        },
      );
    });
  });

  app.get("/api/leaderboard", (req, res) => {
    const sql = `SELECT pseudo, temps_secondes FROM game_history ORDER BY temps_secondes DESC LIMIT 50`;
    db.all(sql, [], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });
}

module.exports = { registerScoreRoutes };
