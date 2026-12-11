import { io } from "socket.io-client";

const socketUrl = import.meta.env.VITE_SOCKET_URL?.trim() || "http://localhost:3100";
const privateSocketUrl = import.meta.env.VITE_PRIVATE_SOCKET_URL?.trim() || "http://localhost:3200";

// [CHAT-IMPL] Shared Socket.IO connection for the Groups chat UI.
// Authentication is intentionally omitted until the backend auth flow is designed.
export const socketClient = io(socketUrl, {
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 500,
    reconnectionDelayMax: 5000,
});

// Private one-to-one chats use the realtime server's dedicated 3200 gateway.
export const privateSocketClient = io(privateSocketUrl, {
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 500,
    reconnectionDelayMax: 5000,
});
