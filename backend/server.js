const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const os = require("os");
const { createDatabase } = require("./db/init");
const { registerCryptoRoutes } = require("./routes/crypto");
const { registerScoreRoutes } = require("./routes/scores");
const { registerRoomSockets } = require("./sockets/rooms");

const app = express();
app.use(express.json());

const server = http.createServer(app);
// Same origin as the frontend (served by this server, or Vite proxy in dev): no CORS.
const io = new Server(server);

const db = createDatabase();
registerRoomSockets(io, db);
registerCryptoRoutes(app);
registerScoreRoutes(app, db);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Built frontend (copied into ./public by deploy/build-frontend.sh).
// Absent in development: Vite serves the frontend then.
const publicDir = path.join(__dirname, "public");
app.use(
  "/assets",
  express.static(path.join(publicDir, "assets"), { immutable: true, maxAge: "1y" }),
);
app.use(express.static(publicDir));
// SPA fallback for react-router (excluding API and socket.io)
app.get(/^\/(?!api\/|socket\.io\/).*/, (req, res, next) => {
  res.sendFile(path.join(publicDir, "index.html"), (err) => err && next());
});

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
}

// PORT: provided by Clever Cloud (8080). HOST: 127.0.0.1 behind lighttpd.
const PORT = Number(process.env.PORT) || 3001;
const HOST = process.env.HOST || "0.0.0.0";

server.listen(PORT, HOST, () => {
  console.log("========================================");
  console.log("Escape Game server is up!");
  console.log(`Listening: http://${HOST}:${PORT}`);
  if (HOST === "0.0.0.0") console.log(`Network:   http://${getLocalIp()}:${PORT}`);
  console.log("========================================");
});
