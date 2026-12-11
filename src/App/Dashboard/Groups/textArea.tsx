import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faPaperclip, faFaceSmile } from "@fortawesome/free-solid-svg-icons";
import Button from "../ui/Button";

type Props = {
    onSend?: (text: string) => void;
    onTyping?: (isTyping: boolean) => void;
};

// [CHAT-IMPL] Optional callbacks connect this existing composer to live group chat.
function TextArea({ onSend, onTyping }: Props): React.JSX.Element {
    const [draft, setDraft] = useState("");

    function sendDraft(): void {
        if (!draft.trim() || !onSend) {
            return;
        }
        onSend(draft);
        setDraft("");
        onTyping?.(false);
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>): void {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            sendDraft();
        }
    }

    return (
        <div className="m-4 flex items-end gap-2 rounded-ds-card border border-ds-border bg-[#060e20] p-2">
            <Button iconOnly variant="ghost" aria-label="Attach file">
                <FontAwesomeIcon icon={faPaperclip} />
            </Button>
            <textarea
                value={draft}
                onChange={(event) => {
                    setDraft(event.target.value);
                    onTyping?.(event.target.value.trim().length > 0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="h-10 max-h-24 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-ds-primary outline-none scrollbar-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
            />
            <Button iconOnly variant="ghost" aria-label="Add emoji">
                <FontAwesomeIcon icon={faFaceSmile} />
            </Button>
            <Button iconOnly variant={draft.trim() ? "primary" : "ghost"} disabled={!draft.trim()} onClick={sendDraft} aria-label="Send message">
                <FontAwesomeIcon icon={faPaperPlane} />
            </Button>
        </div>
    );
}

export default TextArea;
