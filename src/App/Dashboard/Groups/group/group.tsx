import React from "react";
import Message from "../message/message";
import TextArea from "../textArea";
import type { ChatMessage } from "../messageSchema";

type Props = {
    messages?: ChatMessage[];
    typingName?: string | null;
    connectionError?: string | null;
    onSend?: (text: string) => void;
    onTyping?: (isTyping: boolean) => void;
};

function formatDate(value: string): string {
    return new Date(value).toLocaleDateString();
}

function formatTime(value: string): string {
    return new Date(value).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function GroupContainer({ messages = [], typingName = null, connectionError = null, onSend, onTyping }: Props): React.JSX.Element {
    return (
        <div className="h-auto flex flex-1 flex-col">
            {connectionError ? (
                <p role="alert" className="border-b border-ds-border bg-ds-raised px-4 py-2 text-sm text-ds-danger">
                    Private chat: {connectionError}
                </p>
            ) : null}
            <div className="h-[60dvh] overflow-y-auto px-4 py-5 scrollbar-none">
                {messages.map((message) => (
                    <Message
                        key={message.id}
                        sender={message.sender}
                        text={message.text}
                        status={message.status}
                        dateSent={formatDate(message.dateSent)}
                        timeSent={formatTime(message.dateSent)}
                    />
                ))}
                {typingName ? <p className="px-2 text-xs text-ds-muted">{typingName} is typing…</p> : null}
            </div>
            <TextArea onSend={onSend} onTyping={onTyping} />
        </div>
    );
}

export default GroupContainer;
