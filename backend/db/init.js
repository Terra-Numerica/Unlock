const sqlite3 = require("sqlite3").verbose();
const path = require("path");

function createDatabase() {
  // const dbPath = path.resolve(__dirname, "..", "database.sqlite");
  const dbPath = "/var/db/database.sqlite";
  const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error("Erreur SQLite:", err.message);
    else console.log("Base de données SQLite connectée");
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
