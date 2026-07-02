const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const os = require("os");
const { createDatabase } = require("./db/init");
const { registerCryptoRoutes } = require("./routes/crypto");
const { registerScoreRoutes } = require("./routes/scores");
const { registerRoomSockets } = require("./sockets/rooms");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

const db = createDatabase();
registerRoomSockets(io);
registerCryptoRoutes(app);
registerScoreRoutes(app, db);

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

const PORT = 3001;
app.get("/", (req, res) => {
  res.send("Serveur Backend Escape Game est en ligne !");
});

server.listen(PORT, "0.0.0.0", () => {
  const ip = getLocalIp();
  console.log("========================================");
  console.log("Serveur Backend opérationnel !");
  console.log(`Local:    http://localhost:${PORT}`);
  console.log(`Réseau:   http://${ip}:${PORT}`);
  console.log("========================================");
});
