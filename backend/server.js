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
// Même origine que le frontend (servi par ce serveur, ou proxy Vite en dev) : pas de CORS.
const io = new Server(server);

const db = createDatabase();
registerRoomSockets(io);
registerCryptoRoutes(app);
registerScoreRoutes(app, db);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Frontend buildé (copié dans ./public par deploy/build-frontend.sh).
// Absent en développement : Vite sert alors le frontend.
const publicDir = path.join(__dirname, "public");
app.use(
  "/assets",
  express.static(path.join(publicDir, "assets"), { immutable: true, maxAge: "1y" }),
);
app.use(express.static(publicDir));
// Fallback SPA pour react-router (hors API et socket.io)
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

// PORT : fourni par Clever Cloud (8080). HOST : 127.0.0.1 derrière lighttpd.
const PORT = Number(process.env.PORT) || 3001;
const HOST = process.env.HOST || "0.0.0.0";

server.listen(PORT, HOST, () => {
  console.log("========================================");
  console.log("Serveur Escape Game opérationnel !");
  console.log(`Écoute:   http://${HOST}:${PORT}`);
  if (HOST === "0.0.0.0") console.log(`Réseau:   http://${getLocalIp()}:${PORT}`);
  console.log("========================================");
});
