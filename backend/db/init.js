// Scores, in SQLite through the module built into Node (no native dependency to install).
// The calls are synchronous and throw on error: the callers catch. A game is written once, so this is enough.
const { DatabaseSync } = require("node:sqlite");
const fs = require("fs");
const path = require("path");

// Database location: DB_PATH (prod) or ./data/database.sqlite (dev); ":memory:" for the tests.
// On Clever Cloud, DB_PATH must point inside a FS Bucket (see deploy/README.md).
function createDatabase(location = process.env.DB_PATH || path.join(__dirname, "..", "data", "database.sqlite")) {
  const inMemory = location === ":memory:";
  const dbPath = inMemory ? location : path.resolve(location);
  if (!inMemory) fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA busy_timeout = 1000"); // wait for a lock held by someone else (a backup, a previous instance)
  db.exec(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pseudo TEXT UNIQUE,
      score_total INTEGER DEFAULT 0,
      parties_jouees INTEGER DEFAULT 0
  )`);
  db.exec(`CREATE TABLE IF NOT EXISTS game_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      room_code TEXT,
      pseudo TEXT,
      score INTEGER,
      temps_secondes INTEGER,
      difficulte TEXT,
      date_partie DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  console.log("SQLite database ready");
  return db;
}

// A game won: one line in the history (solo player or whole team), and one more game played for each player.
// All or nothing.
function recordGame(db, { roomCode, players, temps }) {
  db.exec("BEGIN");
  try {
    db.prepare("INSERT INTO game_history (room_code, pseudo, score, temps_secondes) VALUES (?, ?, 0, ?)").run(
      roomCode,
      players.join(", "),
      temps,
    );
    const played = db.prepare(
      `INSERT INTO users (pseudo, score_total, parties_jouees) VALUES (?, 0, 1)
       ON CONFLICT(pseudo) DO UPDATE SET parties_jouees = parties_jouees + 1`,
    );
    for (const pseudo of players) played.run(pseudo);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

function leaderboard(db) {
  return db.prepare("SELECT pseudo, temps_secondes FROM game_history ORDER BY temps_secondes DESC LIMIT 50").all();
}

module.exports = { createDatabase, recordGame, leaderboard };
