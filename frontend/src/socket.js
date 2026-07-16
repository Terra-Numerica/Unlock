import { io } from "socket.io-client";
import { publicUrl } from "./utils/paths";

const socket = io({
  path: publicUrl("socket.io/"),
  transports: ["websocket", "polling"],
});

export default socket;
