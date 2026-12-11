// [CHAT-IMPL] Canonical message contract mirrors Groups/example.json/example.json.
export interface ChatMessage {
    id: string;
    type: "text";
    sender: {
        id: string;
        name: string;
        profileImage: string;
    };
    room: {
        id: string;
        name: string;
    };
    text: string;
    status: string;
    dateSent: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasExactKeys(value: Record<string, unknown>, expectedKeys: string[]): boolean {
    const keys = Object.keys(value);
    return keys.length === expectedKeys.length && expectedKeys.every((key) => Object.hasOwn(value, key));
}

// [CHAT-IMPL] Reject extra and missing fields so every socket payload keeps the example.json shape.
export function isChatMessage(value: unknown): value is ChatMessage {
    if (!isRecord(value) || !hasExactKeys(value, ["id", "type", "sender", "room", "text", "status", "dateSent"])) {
        return false;
    }

    const sender = value.sender;
    const room = value.room;

    return (
        typeof value.id === "string" &&
        value.id.length > 0 &&
        value.type === "text" &&
        isRecord(sender) &&
        hasExactKeys(sender, ["id", "name", "profileImage"]) &&
        typeof sender.id === "string" &&
        typeof sender.name === "string" &&
        typeof sender.profileImage === "string" &&
        isRecord(room) &&
        hasExactKeys(room, ["id", "name"]) &&
        typeof room.id === "string" &&
        room.id.length > 0 &&
        typeof room.name === "string" &&
        typeof value.text === "string" &&
        typeof value.status === "string" &&
        typeof value.dateSent === "string" &&
        Number.isFinite(Date.parse(value.dateSent))
    );
}
