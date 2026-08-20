import { io, Socket } from "socket.io-client";
import { SOCKET_URL } from "../constants/constants";

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socket.on("connect", () => {
      console.log("⚡ Connected to MedHelp Real-Time Socket Server:", socket?.id);
    });

    socket.on("disconnect", () => {
      console.log("🔌 Disconnected from Socket Server");
    });
  }

  return socket;
};
