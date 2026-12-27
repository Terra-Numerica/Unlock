import { describe, it, expect, afterEach } from "vitest";
import express from "express";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { registerScoreRoutes } = require("./scores");

let server;

async function setup(rows) {
  const app = express();
  app.use(express.json());
  const db = {
    serialize: (f) => f(),
    run: (sql, params, done) => {
      rows.push(params);
      done?.(null);
    },
  };
  registerScoreRoutes(app, db);
  await new Promise((resolve) => (server = app.listen(0, resolve)));
  return (body) =>
    fetch(`http://localhost:${server.address().port}/api/save-score`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
}

afterEach(() => new Promise((resolve) => server.close(resolve)));

describe("save-score", () => {
  it("saves a solo game, without trusting the score and the room code sent", async () => {
    const rows = [];
    const post = await setup(rows);
    const res = await post({ pseudo: " Détective ", temps: 120, score: 999, roomCode: "ABC" });
    expect(res.status).toBe(200);
    expect(rows).toEqual([["Détective", 120], ["Détective"]]);
  });

  it("rejects what no game can produce", async () => {
    const rows = [];
    const post = await setup(rows);
    const bad = [
      {},
      { pseudo: "Ana", temps: 3601 },
      { pseudo: "Ana", temps: -1 },
      { pseudo: "Ana", temps: "12" },
      { pseudo: "<b>", temps: 10 },
      { pseudo: "x".repeat(16), temps: 10 },
    ];
    for (const body of bad) expect((await post(body)).status).toBe(400);
    expect(rows).toEqual([]);
  });
});
