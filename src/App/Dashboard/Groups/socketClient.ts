import { io } from "socket.io-client";

const socketUrl = import.meta.env.VITE_SOCKET_URL?.trim() || "http://localhost:3100";

// [CHAT-IMPL] Shared Socket.IO connection for the Groups chat UI.
// Authentication is intentionally omitted until the backend auth flow is designed.
export const socketClient = io(socketUrl, {
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 500,
    reconnectionDelayMax: 5000,
});
