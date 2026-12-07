import React, { useRef } from "react";

type Props = {
    content: string;
    filename: string;
    onChange: (content: string) => void;
    onCursorChange: (line: number, column: number) => void;
    onOpen: () => void;
    onStartTyping: () => void;
};

function TextArea({ content, filename, onChange, onCursorChange, onOpen, onStartTyping }: Props): React.JSX.Element {
    const gutterRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    function syncScroll(event: React.UIEvent<HTMLTextAreaElement>): void {
        if (gutterRef.current) gutterRef.current.scrollTop = event.currentTarget.scrollTop;
    }

    function updateCursor(): void {
        const textarea = textareaRef.current;
        if (!textarea) return;
        const beforeCursor = content.slice(0, textarea.selectionStart);
        const lines = beforeCursor.split("\n");
        onCursorChange(lines.length, lines[lines.length - 1].length + 1);
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>): void {
        if (event.key !== "Tab") return;
        event.preventDefault();
        const textarea = textareaRef.current;
        if (!textarea) return;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        onChange(content.slice(0, start) + "  " + content.slice(end));
        requestAnimationFrame(() => {
            textarea.selectionStart = start + 2;
            textarea.selectionEnd = start + 2;
        });
    }

    function lineNumbers(): React.ReactNode {
        const lineCount = content.split("\n").length;
        const elements: React.ReactNode[] = [];
        let index = 1;
        while (index <= lineCount) {
            elements.push(<div key={index}>{String(index).padStart(2, "0")}</div>);
            index += 1;
        }
        return elements;
    }

    if (!filename && content === "") {
        return (
            <div className="relative flex min-h-0 flex-1">
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center">
                    <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-ds-card border border-ds-border bg-ds-raised text-lg font-heading text-ds-accent">{"{ }"}</span>
                    <h2 className="text-lg font-semibold text-ds-primary">No file open</h2>
                    <p className="mt-1 text-sm text-ds-muted">Open a text file or begin a new document.</p>
                    <button type="button" onClick={onOpen} className="mt-4 h-10 rounded-ds-card border border-vasto-blue/50 bg-vasto-blue px-4 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">Open file</button>
                    <button type="button" onClick={onStartTyping} className="mt-2 h-9 text-sm text-vasto-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">Start typing</button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-0 flex-1 overflow-hidden bg-[#060e20]">
            <div ref={gutterRef} aria-hidden="true" className="w-14 shrink-0 select-none overflow-hidden border-r border-ds-border py-4 pr-3 text-right font-mono text-xs leading-[1.6] text-ds-muted">
                {lineNumbers()}
            </div>
            <textarea
                ref={textareaRef}
                value={content}
                onChange={(event) => onChange(event.target.value)}
                onScroll={syncScroll}
                onKeyUp={updateCursor}
                onClick={updateCursor}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                autoComplete="off"
                style={{ tabSize: 2 }}
                className="min-h-0 flex-1 resize-none overflow-auto whitespace-pre bg-transparent px-4 py-4 font-mono text-sm leading-[1.6] text-ds-primary outline-none caret-vasto-cyan"
            />
        </div>
    );
}

export default TextArea;
