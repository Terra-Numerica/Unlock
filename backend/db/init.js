const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

// Database location: DB_PATH (prod) or ./data/database.sqlite (dev).
// On Clever Cloud, DB_PATH must point inside a FS Bucket (see deploy/README.md).
function createDatabase() {
  const dbPath = path.resolve(
    process.env.DB_PATH || path.join(__dirname, "..", "data", "database.sqlite"),
  );
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error("SQLite error:", err.message);
    else console.log("SQLite database connected");
  });

  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pseudo TEXT UNIQUE,
        score_total INTEGER DEFAULT 0,
        parties_jouees INTEGER DEFAULT 0
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS game_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        room_code TEXT,
        pseudo TEXT,
        score INTEGER,
        temps_secondes INTEGER,
        difficulte TEXT,
        date_partie DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  });

  return db;
}

module.exports = { createDatabase };
