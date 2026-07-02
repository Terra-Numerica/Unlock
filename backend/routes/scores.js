function registerScoreRoutes(app, db) {
  app.post("/api/save-score", (req, res) => {
    const { pseudo, score, temps, roomCode } = req.body;

    db.serialize(() => {
      db.run(
        `INSERT INTO game_history (room_code, pseudo, score, temps_secondes) VALUES (?, ?, ?, ?)`,
        [roomCode, pseudo, score, temps],
      );

      db.run(
        `INSERT INTO users (pseudo, score_total, parties_jouees) VALUES (?, ?, 1)
                ON CONFLICT(pseudo) DO UPDATE SET 
                score_total = score_total + excluded.score_total,
                parties_jouees = parties_jouees + 1`,
        [pseudo, score],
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
