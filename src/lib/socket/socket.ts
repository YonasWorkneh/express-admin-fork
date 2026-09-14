import { io, Socket } from "socket.io-client";
import { API_BASE_URL } from "@/lib/api/config";

/**
 * Socket server URL. Set VITE_SOCKET_URL when realtime is served from a
 * different host than the REST API; otherwise the API host is used.
 */
const SOCKET_URL: string = import.meta.env.VITE_SOCKET_URL || API_BASE_URL;

let socket: Socket | null = null;

/** Open a socket authenticated with the given JWT, replacing any existing one. */
export const initializeSocket = (token: string): Socket => {
  disconnectSocket();

  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ["websocket", "polling"],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 5,
  });

  if (import.meta.env.DEV) {
    socket.on("connect_error", (error) => {
      console.warn("Socket connection error:", error.message);
    });
  }

  return socket;
};

/**
 * Use a refreshed token for future (re)connections without dropping the
 * current connection.
 */
export const updateSocketToken = (token: string): void => {
  if (socket) socket.auth = { token };
};

export const disconnectSocket = (): void => {
  if (socket) {
    socket.removeAllListeners();
    socket.disconnect();
    socket = null;
  }
};
