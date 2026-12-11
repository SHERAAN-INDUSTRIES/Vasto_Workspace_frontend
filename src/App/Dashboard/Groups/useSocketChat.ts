import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatGroup, ChatStorageUsage } from "./chatStorage";
import { clearMessages, loadMessages, saveMessages } from "./chatStorage";
import { isChatMessage, type ChatMessage } from "./messageSchema";
import { socketClient } from "./socketClient";

const LOCAL_SENDER = {
    id: "user_local",
    name: "You",
    profileImage: "",
};

function mergeMessages(...messageSets: ChatMessage[][]): ChatMessage[] {
    const messages = new Map<string, ChatMessage>();
    for (const messageSet of messageSets) {
        for (const message of messageSet) {
            messages.set(message.id, message);
        }
    }
    return [...messages.values()].sort((left, right) => Date.parse(left.dateSent) - Date.parse(right.dateSent));
}

function formatError(error: unknown): string {
    return error instanceof Error ? error.message : "An unexpected chat error occurred.";
}

export interface SocketChatState {
    messages: ChatMessage[];
    typingName: string | null;
    connectionError: string | null;
    storageError: string | null;
    storageWarningPercent: number | null;
    sendMessage: (text: string) => void;
    updateTyping: (isTyping: boolean) => void;
    clearCurrentGroupMessages: () => Promise<void>;
    clearAllMessages: () => Promise<void>;
}

// [CHAT-IMPL] Owns the group's socket membership, schema-checked events, and client-side persistence.
export function useSocketChat(group: ChatGroup): SocketChatState {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [typingName, setTypingName] = useState<string | null>(null);
    const [connectionError, setConnectionError] = useState<string | null>(null);
    const [storageError, setStorageError] = useState<string | null>(null);
    const [storageWarningPercent, setStorageWarningPercent] = useState<number | null>(null);
    const messagesRef = useRef<ChatMessage[]>([]);
    const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const persist = useCallback(async (nextMessages: ChatMessage[]) => {
        try {
            const usage: ChatStorageUsage | null = await saveMessages(group.id, nextMessages);
            setStorageError(null);
            setStorageWarningPercent(usage && usage.percent > 80 ? Math.ceil(usage.percent) : null);
        } catch (error) {
            setStorageError(formatError(error));
        }
    }, [group.id]);

    const appendMessage = useCallback((message: ChatMessage) => {
        if (message.room.id !== group.id || messagesRef.current.some((existing) => existing.id === message.id)) {
            return;
        }
        const nextMessages = mergeMessages(messagesRef.current, [message]);
        messagesRef.current = nextMessages;
        setMessages(nextMessages);
        void persist(nextMessages);
    }, [group.id, persist]);

    useEffect(() => {
        let isCurrent = true;

        void loadMessages(group.id).then((cachedMessages) => {
            if (!isCurrent) {
                return;
            }
            const restored = mergeMessages(cachedMessages, messagesRef.current);
            messagesRef.current = restored;
            setMessages(restored);
        }).catch((error: unknown) => {
            if (isCurrent) {
                setStorageError(formatError(error));
            }
        });

        return () => {
            isCurrent = false;
        };
    }, [group.id]);

    useEffect(() => {
        const roomPayload = { groupId: group.id };
        const joinGroup = () => {
            setConnectionError(null);
            socketClient.emit("join_group", roomPayload);
        };
        const receiveMessage = (payload: unknown) => {
            if (!isChatMessage(payload)) {
                setConnectionError("Received a chat message that does not match the required schema.");
                return;
            }
            appendMessage(payload);
        };
        const receiveHistory = (payload: unknown) => {
            if (!Array.isArray(payload) || !payload.every(isChatMessage) || payload.some((message) => message.room.id !== group.id)) {
                setConnectionError("Received room history that does not match the required schema.");
                return;
            }
            const merged = mergeMessages(payload, messagesRef.current);
            messagesRef.current = merged;
            setMessages(merged);
            void persist(merged);
        };
        const receiveTyping = (payload: unknown) => {
            if (
                typeof payload !== "object" ||
                payload === null ||
                !("groupId" in payload) ||
                payload.groupId !== group.id ||
                !("name" in payload) ||
                typeof payload.name !== "string" ||
                !("isTyping" in payload) ||
                typeof payload.isTyping !== "boolean"
            ) {
                return;
            }

            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
            setTypingName(payload.isTyping ? payload.name : null);
            if (payload.isTyping) {
                typingTimeoutRef.current = setTimeout(() => setTypingName(null), 3000);
            }
        };
        const receiveConnectionError = (error: Error) => setConnectionError(error.message);
        const receiveChatError = (payload: unknown) => {
            setConnectionError(typeof payload === "string" ? payload : "The chat server rejected an event.");
        };

        socketClient.on("connect", joinGroup);
        socketClient.on("receive_message", receiveMessage);
        socketClient.on("room_history", receiveHistory);
        socketClient.on("user_typing", receiveTyping);
        socketClient.on("connect_error", receiveConnectionError);
        socketClient.on("chat_error", receiveChatError);

        if (socketClient.connected) {
            joinGroup();
        } else {
            socketClient.connect();
        }

        return () => {
            socketClient.off("connect", joinGroup);
            socketClient.off("receive_message", receiveMessage);
            socketClient.off("room_history", receiveHistory);
            socketClient.off("user_typing", receiveTyping);
            socketClient.off("connect_error", receiveConnectionError);
            socketClient.off("chat_error", receiveChatError);
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
            if (socketClient.connected) {
                socketClient.emit("leave_group", roomPayload);
            }
        };
    }, [appendMessage, group.id, persist]);

    const sendMessage = useCallback((text: string) => {
        const normalizedText = text.trim();
        if (!normalizedText) {
            return;
        }

        const message: ChatMessage = {
            id: `msg_${crypto.randomUUID()}`,
            type: "text",
            sender: LOCAL_SENDER,
            room: { id: group.id, name: group.name },
            text: normalizedText,
            status: "sent",
            dateSent: new Date().toISOString(),
        };
        if (!isChatMessage(message)) {
            setConnectionError("The outgoing chat message does not match the required schema.");
            return;
        }

        appendMessage(message);
        socketClient.emit("send_message", message);
    }, [appendMessage, group.id, group.name]);

    const updateTyping = useCallback((isTyping: boolean) => {
        if (socketClient.connected) {
            socketClient.emit("user_typing", { groupId: group.id, name: LOCAL_SENDER.name, isTyping });
        }
    }, [group.id]);

    const clearMessagesAndUpdateState = useCallback(async (groupId?: string) => {
        try {
            const usage = await clearMessages(groupId);
            if (!groupId || groupId === group.id) {
                messagesRef.current = [];
                setMessages([]);
            }
            setStorageError(null);
            setStorageWarningPercent(usage && usage.percent > 80 ? Math.ceil(usage.percent) : null);
        } catch (error) {
            setStorageError(formatError(error));
        }
    }, [group.id]);

    const clearCurrentGroupMessages = useCallback(
        () => clearMessagesAndUpdateState(group.id),
        [clearMessagesAndUpdateState, group.id],
    );
    const clearAllMessages = useCallback(
        () => clearMessagesAndUpdateState(),
        [clearMessagesAndUpdateState],
    );

    return {
        messages,
        typingName,
        connectionError,
        storageError,
        storageWarningPercent,
        sendMessage,
        updateTyping,
        clearCurrentGroupMessages,
        clearAllMessages,
    };
}
