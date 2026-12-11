import React from "react";
import Message from "./message/message";
import TextArea from "./textArea";
import type { ChatGroup } from "./chatStorage";
import { useSocketChat } from "./useSocketChat";

function formatDate(value: string): string {
    return new Date(value).toLocaleDateString();
}

function formatTime(value: string): string {
    return new Date(value).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

// [CHAT-IMPL] Renders persisted and live messages for the selected group.
function GroupChatPanel({ group }: { group: ChatGroup }): React.JSX.Element {
    const chat = useSocketChat(group);

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            {chat.connectionError ? (
                <p role="alert" className="border-b border-ds-border bg-ds-raised px-4 py-2 text-sm text-ds-danger">
                    Realtime chat: {chat.connectionError}
                </p>
            ) : null}
            {chat.storageError ? (
                <p role="alert" className="border-b border-ds-border bg-ds-raised px-4 py-2 text-sm text-ds-danger">
                    Chat storage: {chat.storageError}
                </p>
            ) : null}
            {chat.storageWarningPercent !== null ? (
                <div role="status" className="flex flex-wrap items-center gap-2 border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-200">
                    <span>Chat storage is almost full ({chat.storageWarningPercent}%).</span>
                    <button type="button" className="underline underline-offset-2" onClick={() => void chat.clearCurrentGroupMessages()}>
                        Clear current group
                    </button>
                    <button type="button" className="underline underline-offset-2" onClick={() => void chat.clearAllMessages()}>
                        Clear all chat messages
                    </button>
                </div>
            ) : null}
            <div className="h-[60dvh] min-h-0 flex-1 overflow-y-auto px-4 py-5 scrollbar-none">
                {chat.messages.map((message) => (
                    <Message
                        key={message.id}
                        sender={message.sender}
                        text={message.text}
                        status={message.status}
                        dateSent={formatDate(message.dateSent)}
                        timeSent={formatTime(message.dateSent)}
                    />
                ))}
                {chat.typingName ? <p className="px-2 text-xs text-ds-muted">{chat.typingName} is typing…</p> : null}
            </div>
            <TextArea onSend={chat.sendMessage} onTyping={chat.updateTyping} />
        </div>
    );
}

export default GroupChatPanel;
