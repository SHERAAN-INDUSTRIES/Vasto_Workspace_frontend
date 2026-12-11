import { useCallback, useEffect, useRef, useState } from "react";
import { clearMessages, loadMessages, saveMessages, type ChatStorageUsage } from "./chatStorage";
import { isChatMessage, type ChatMessage } from "./messageSchema";
import { privateSocketClient } from "./socketClient";

export interface PrivateMember {
    id: string;
    name: string;
}

const LOCAL_SENDER = {
    id: "user_local",
    name: "You",
    profileImage: "",
};

function privateRoomId(memberId: string): string {
    return `private:${[LOCAL_SENDER.id, memberId].sort().join(":")}`;
}

function mergeMessages(...messageSets: ChatMessage[][]): ChatMessage[] {
    const messages = new Map<string, ChatMessage>();
    for (const messageSet of messageSets) {
        for (const message of messageSet) {
            messages.set(message.id, message);
        }
    }
    return [...messages.values()].sort((left, right) => Date.parse(left.dateSent) - Date.parse(right.dateSent));
}

export function usePrivateChat(member: PrivateMember | null) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [typingName, setTypingName] = useState<string | null>(null);
    const [connectionError, setConnectionError] = useState<string | null>(null);
    const [storageError, setStorageError] = useState<string | null>(null);
    const [storageWarningPercent, setStorageWarningPercent] = useState<number | null>(null);
    const messagesRef = useRef<ChatMessage[]>([]);

    const roomId = member ? privateRoomId(member.id) : null;

    const persist = useCallback(async (nextMessages: ChatMessage[]) => {
        if (!roomId) {
            return;
        }
        try {
            const usage: ChatStorageUsage | null = await saveMessages(roomId, nextMessages);
            setStorageError(null);
            setStorageWarningPercent(usage && usage.percent > 80 ? Math.ceil(usage.percent) : null);
        } catch (error) {
            setStorageError(error instanceof Error ? error.message : "Could not save private chat messages.");
        }
    }, [roomId]);

    useEffect(() => {
        if (!roomId) {
            messagesRef.current = [];
            return;
        }

        let isCurrent = true;
        void loadMessages(roomId).then((cachedMessages) => {
            if (isCurrent) {
                messagesRef.current = cachedMessages;
                setMessages(cachedMessages);
            }
        }).catch((error: unknown) => {
            if (isCurrent) {
                setStorageError(error instanceof Error ? error.message : "Could not load private chat messages.");
            }
        });

        return () => {
            isCurrent = false;
        };
    }, [roomId]);

    useEffect(() => {
        if (!member || !roomId) {
            return;
        }

        const joinRoom = () => {
            setConnectionError(null);
            privateSocketClient.emit("identify", { userId: LOCAL_SENDER.id });
            privateSocketClient.emit("join_private_room", { roomId });
        };

        const receiveMessage = (payload: unknown) => {
            if (!isChatMessage(payload) || payload.room.id !== roomId) {
                setConnectionError("Received a private message that does not match the required schema.");
                return;
            }
            const nextMessages = mergeMessages(messagesRef.current, [payload]);
            if (messagesRef.current.some((existing) => existing.id === payload.id)) {
                return;
            }
            messagesRef.current = nextMessages;
            setMessages(nextMessages);
            void persist(nextMessages);
        };

        const receiveTyping = (payload: unknown) => {
            if (
                typeof payload !== "object" ||
                payload === null ||
                !("roomId" in payload) ||
                payload.roomId !== roomId ||
                !("name" in payload) ||
                typeof payload.name !== "string" ||
                !("isTyping" in payload) ||
                typeof payload.isTyping !== "boolean"
            ) {
                return;
            }
            setTypingName(payload.isTyping ? payload.name : null);
        };

        const receiveConnectionError = (error: Error) => setConnectionError(error.message);
        const receiveChatError = (payload: unknown) => {
            setConnectionError(typeof payload === "string" ? payload : "The private chat server rejected an event.");
        };

        privateSocketClient.on("connect", joinRoom);
        privateSocketClient.on("receive_private_message", receiveMessage);
        privateSocketClient.on("message", receiveMessage);
        privateSocketClient.on("private_typing", receiveTyping);
        privateSocketClient.on("connect_error", receiveConnectionError);
        privateSocketClient.on("private_chat_error", receiveChatError);

        if (privateSocketClient.connected) {
            joinRoom();
        } else {
            privateSocketClient.connect();
        }

        return () => {
            privateSocketClient.off("connect", joinRoom);
            privateSocketClient.off("receive_private_message", receiveMessage);
            privateSocketClient.off("message", receiveMessage);
            privateSocketClient.off("private_typing", receiveTyping);
            privateSocketClient.off("connect_error", receiveConnectionError);
            privateSocketClient.off("private_chat_error", receiveChatError);
            if (privateSocketClient.connected) {
                privateSocketClient.emit("leave_private_room", { roomId });
            }
        };
    }, [member, persist, roomId]);

    const sendMessage = useCallback((text: string) => {
        if (!member || !roomId) {
            return;
        }
        const normalizedText = text.trim();
        if (!normalizedText) {
            return;
        }

        const message: ChatMessage = {
            id: `msg_${crypto.randomUUID()}`,
            type: "text",
            sender: LOCAL_SENDER,
            room: { id: roomId, name: member.name },
            text: normalizedText,
            status: "sent",
            dateSent: new Date().toISOString(),
        };

        if (!isChatMessage(message)) {
            setConnectionError("The outgoing private message does not match the required schema.");
            return;
        }

        if (messagesRef.current.some((existing) => existing.id === message.id)) {
            return;
        }
        const nextMessages = mergeMessages(messagesRef.current, [message]);
        messagesRef.current = nextMessages;
        setMessages(nextMessages);
        void persist(nextMessages);
        privateSocketClient.emit("send_private_message", {
            roomId,
            recipientId: member.id,
            message,
        });
    }, [member, persist, roomId]);

    const updateTyping = useCallback((isTyping: boolean) => {
        if (!member || !roomId || !privateSocketClient.connected) {
            return;
        }
        privateSocketClient.emit("private_typing", {
            roomId,
            name: LOCAL_SENDER.name,
            isTyping,
        });
    }, [member, roomId]);

    const clearCurrentConversation = useCallback(async () => {
        if (!roomId) {
            return;
        }
        try {
            const usage: ChatStorageUsage | null = await clearMessages(roomId);
            messagesRef.current = [];
            setMessages([]);
            setStorageError(null);
            setStorageWarningPercent(usage && usage.percent > 80 ? Math.ceil(usage.percent) : null);
        } catch (error) {
            setStorageError(error instanceof Error ? error.message : "Could not clear private chat messages.");
        }
    }, [roomId]);

    return {
        messages,
        typingName,
        connectionError,
        storageError,
        storageWarningPercent,
        sendMessage,
        updateTyping,
        clearCurrentConversation,
    };
}
