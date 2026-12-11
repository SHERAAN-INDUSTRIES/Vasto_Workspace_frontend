import { isChatMessage, type ChatMessage } from "./messageSchema";

const CACHE_NAME = "vasto-chat-v1";
const GROUPS_KEY = "vasto-chat-groups-v1";
const MESSAGE_INDEX_KEY = "vasto-chat-index-v1";

export interface ChatGroup {
    id: string;
    name: string;
}

export interface ChatStorageUsage {
    usage: number;
    quota: number;
    percent: number;
}

export const DEFAULT_CHAT_GROUPS: ChatGroup[] = [
    { id: "room-general", name: "general" },
    { id: "room-development", name: "development" },
    { id: "room-design", name: "design" },
    { id: "room-random", name: "random" },
];

export const CHAT_GROUP_CREATED_EVENT = "vasto-chat-group-created";

interface MessageIndex {
    lastMessageIds: Record<string, string>;
}

function requireBrowserStorage(): void {
    if (typeof window === "undefined" || typeof caches === "undefined") {
        throw new Error("Chat storage requires a browser with the Cache API.");
    }
}

function isChatGroup(value: unknown): value is ChatGroup {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return false;
    }

    const candidate = value as Record<string, unknown>;
    return (
        Object.keys(candidate).length === 2 &&
        Object.hasOwn(candidate, "id") &&
        Object.hasOwn(candidate, "name") &&
        typeof candidate.id === "string" &&
        candidate.id.length > 0 &&
        typeof candidate.name === "string" &&
        candidate.name.trim().length > 0
    );
}

function readMessageIndex(): MessageIndex {
    const rawIndex = window.localStorage.getItem(MESSAGE_INDEX_KEY);
    if (rawIndex === null) {
        return { lastMessageIds: {} };
    }

    let parsed: unknown;
    try {
        parsed = JSON.parse(rawIndex);
    } catch (error) {
        throw new Error("The saved chat index is invalid JSON.", { cause: error });
    }

    if (
        typeof parsed !== "object" ||
        parsed === null ||
        !("lastMessageIds" in parsed) ||
        typeof parsed.lastMessageIds !== "object" ||
        parsed.lastMessageIds === null ||
        Array.isArray(parsed.lastMessageIds)
    ) {
        throw new Error("The saved chat index has an invalid shape.");
    }

    return parsed as MessageIndex;
}

function writeMessageIndex(index: MessageIndex): void {
    window.localStorage.setItem(MESSAGE_INDEX_KEY, JSON.stringify(index));
}

function cacheRequest(groupId: string): Request {
    return new Request(new URL(`/__vasto_chat_cache__/${encodeURIComponent(groupId)}`, window.location.origin));
}

export function isChatGroupValue(value: unknown): value is ChatGroup {
    return isChatGroup(value);
}

// [CHAT-IMPL] The local group snapshot lets the Groups view restore created rooms after reload.
export function loadChatGroups(): ChatGroup[] {
    requireBrowserStorage();
    const rawGroups = window.localStorage.getItem(GROUPS_KEY);
    if (rawGroups === null) {
        return DEFAULT_CHAT_GROUPS.map((group) => ({ ...group }));
    }

    let parsed: unknown;
    try {
        parsed = JSON.parse(rawGroups);
    } catch (error) {
        throw new Error("The saved chat groups are invalid JSON.", { cause: error });
    }

    if (!Array.isArray(parsed) || !parsed.every(isChatGroup)) {
        throw new Error("The saved chat groups have an invalid shape.");
    }

    return parsed;
}

// [CHAT-IMPL] Called by the existing create-server sheet before its optimistic UI event.
export function persistChatGroup(group: ChatGroup): void {
    requireBrowserStorage();
    if (!isChatGroup(group)) {
        throw new Error("Cannot save an invalid chat group.");
    }

    const groups = loadChatGroups();
    const nextGroups = groups.some((existing) => existing.id === group.id)
        ? groups.map((existing) => (existing.id === group.id ? group : existing))
        : [...groups, group];
    window.localStorage.setItem(GROUPS_KEY, JSON.stringify(nextGroups));
}

// [CHAT-IMPL] Cache API stores full message bodies; localStorage stores only the latest-ID index.
export async function loadMessages(groupId: string): Promise<ChatMessage[]> {
    requireBrowserStorage();
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(cacheRequest(groupId));
    if (!response) {
        return [];
    }

    let parsed: unknown;
    try {
        parsed = await response.json();
    } catch (error) {
        throw new Error(`Cached messages for ${groupId} are invalid JSON.`, { cause: error });
    }

    if (!Array.isArray(parsed) || !parsed.every(isChatMessage) || parsed.some((message) => message.room.id !== groupId)) {
        throw new Error(`Cached messages for ${groupId} do not match the chat message schema.`);
    }

    return parsed;
}

export async function saveMessages(groupId: string, messages: ChatMessage[]): Promise<ChatStorageUsage | null> {
    requireBrowserStorage();
    if (!messages.every((message) => isChatMessage(message) && message.room.id === groupId)) {
        throw new Error(`Refusing to cache invalid messages for ${groupId}.`);
    }

    const cache = await caches.open(CACHE_NAME);
    await cache.put(
        cacheRequest(groupId),
        new Response(JSON.stringify(messages), {
            headers: { "Content-Type": "application/json" },
        }),
    );

    const index = readMessageIndex();
    const lastMessage = messages.at(-1);
    if (lastMessage) {
        index.lastMessageIds[groupId] = lastMessage.id;
    } else {
        delete index.lastMessageIds[groupId];
    }
    writeMessageIndex(index);

    return estimateUsage();
}

export async function clearMessages(groupId?: string): Promise<ChatStorageUsage | null> {
    requireBrowserStorage();
    if (groupId) {
        const cache = await caches.open(CACHE_NAME);
        await cache.delete(cacheRequest(groupId));
    } else {
        await caches.delete(CACHE_NAME);
    }

    const index = readMessageIndex();
    if (groupId) {
        delete index.lastMessageIds[groupId];
    } else {
        index.lastMessageIds = {};
    }
    writeMessageIndex(index);

    return estimateUsage();
}

export async function estimateUsage(): Promise<ChatStorageUsage | null> {
    if (typeof navigator === "undefined" || !navigator.storage?.estimate) {
        return null;
    }

    const estimate = await navigator.storage.estimate();
    if (typeof estimate.usage !== "number" || typeof estimate.quota !== "number") {
        return null;
    }

    const percent = estimate.quota > 0
        ? (estimate.usage / estimate.quota) * 100
        : estimate.usage > 0
            ? 100
            : 0;

    return { usage: estimate.usage, quota: estimate.quota, percent };
}
