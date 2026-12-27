import { describe, it, expect, afterEach } from "vitest";
import express from "express";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { registerScoreRoutes } = require("./scores");
const { createDatabase } = require("../db/init");

let server;

async function setup(db) {
  const app = express();
  app.use(express.json());
  registerScoreRoutes(app, db);
  await new Promise((resolve) => (server = app.listen(0, resolve)));
  const url = `http://localhost:${server.address().port}/api`;
  return {
    post: (body) =>
      fetch(`${url}/save-score`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    ranking: () => fetch(`${url}/leaderboard`),
  };
}

afterEach(() => new Promise((resolve) => server.close(resolve)));

const history = (db) => db.prepare("SELECT room_code, pseudo, score, temps_secondes FROM game_history").all();

describe("save-score", () => {
  it("saves a solo game, without trusting the score and the room code sent", async () => {
    const db = createDatabase(":memory:");
    const { post, ranking } = await setup(db);
    const res = await post({ pseudo: " Détective ", temps: 120, score: 999, roomCode: "ABC" });
    expect(res.status).toBe(200);
    await post({ pseudo: "Détective", temps: 300 });
    expect(history(db)[0]).toEqual({ room_code: "SOLO", pseudo: "Détective", score: 0, temps_secondes: 120 });
    expect(db.prepare("SELECT parties_jouees FROM users").all()).toEqual([{ parties_jouees: 2 }]);
    expect(await (await ranking()).json()).toEqual([
      { pseudo: "Détective", temps_secondes: 300 },
      { pseudo: "Détective", temps_secondes: 120 },
    ]);
  });

  it("answers with an error, without stopping, when the database fails", async () => {
    const db = createDatabase(":memory:");
    db.exec("DROP TABLE users");
    const { post } = await setup(db);
    expect((await post({ pseudo: "Ana", temps: 10 })).status).toBe(500);
    expect(history(db)).toEqual([]); // all or nothing
  });

  it("rejects what no game can produce", async () => {
    const db = createDatabase(":memory:");
    const { post } = await setup(db);
    const bad = [
      {},
      { pseudo: "Ana", temps: 3601 },
      { pseudo: "Ana", temps: -1 },
      { pseudo: "Ana", temps: "12" },
      { pseudo: "<b>", temps: 10 },
      { pseudo: "x".repeat(16), temps: 10 },
    ];
    for (const body of bad) expect((await post(body)).status).toBe(400);
    expect(history(db)).toEqual([]);
  });
});
