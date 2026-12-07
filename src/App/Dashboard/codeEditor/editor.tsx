import React, { useRef, useState } from "react";
import Toolbar from "./toolbar";
import TextArea from "./textArea";
import SaveAsDialog from "./saveAsDialog";
import StatusBar from "./statusBar";
import Toast from "../ui/Toast";

function CodeView(): React.JSX.Element {
    const [content, setContent] = useState("");
    const [filename, setFilename] = useState("");
    const [savedContent, setSavedContent] = useState("");
    const [saveAsOpen, setSaveAsOpen] = useState(false);
    const [cursorLine, setCursorLine] = useState(1);
    const [cursorColumn, setCursorColumn] = useState(1);
    const [toast, setToast] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);
    const dirty = content !== savedContent;

    function save(): void {
        if (!filename) {
            setSaveAsOpen(true);
            return;
        }
        setSavedContent(content);
        setToast("Saved");
    }

    function openSaveAs(): void {
        setSaveAsOpen(true);
    }

    function confirmSaveAs(nextFilename: string): void {
        setFilename(nextFilename);
        setSavedContent(content);
        setSaveAsOpen(false);
        setToast("Saved");
    }

    function openFile(nextFilename: string, nextContent: string): void {
        setFilename(nextFilename);
        setContent(nextContent);
        setSavedContent(nextContent);
        setCursorLine(1);
        setCursorColumn(1);
        setToast("File opened");
    }

    function openPicker(): void {
        if (dirty && !window.confirm("You have unsaved changes. Open another file?")) return;
        fileInputRef.current?.click();
    }

    function readFile(event: React.ChangeEvent<HTMLInputElement>): void {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => openFile(file.name, typeof reader.result === "string" ? reader.result : "");
        reader.readAsText(file);
        event.target.value = "";
    }

    function download(): void {
        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = filename || "untitled.txt";
        anchor.click();
        URL.revokeObjectURL(url);
        setToast(`Downloaded ${filename || "untitled.txt"}`);
    }

    function handleShortcuts(event: React.KeyboardEvent<HTMLElement>): void {
        if (!(event.ctrlKey || event.metaKey)) return;
        if (event.key.toLowerCase() === "s") {
            event.preventDefault();
            if (event.shiftKey) setSaveAsOpen(true);
            else save();
        } else if (event.key.toLowerCase() === "o") {
            event.preventDefault();
            openPicker();
        }
    }

    return (
        <section onKeyDown={handleShortcuts} className="flex h-[calc(100%-70px)] min-h-140 flex-col overflow-hidden rounded-ds-card border border-ds-border bg-ds-surface shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
            <Toolbar
                filename={filename}
                dirty={dirty}
                onSave={save}
                onSaveAs={openSaveAs}
                onOpen={openPicker}
                onDownload={download}
            />
            <input ref={fileInputRef} type="file" accept=".txt,.md,.js,.ts,.jsx,.tsx,.json,.css,.html,.py" className="hidden" onChange={readFile} />
            <TextArea
                content={content}
                filename={filename}
                onChange={(value) => {
                    setContent(value);
                }}
                onCursorChange={(line, column) => {
                    setCursorLine(line);
                    setCursorColumn(column);
                }}
                onOpen={openPicker}
                onStartTyping={() => {
                    setFilename("untitled.txt");
                    setSavedContent("");
                    setCursorLine(1);
                    setCursorColumn(1);
                }}
            />
            <StatusBar line={cursorLine} column={cursorColumn} dirty={dirty} />
            <SaveAsDialog
                isOpen={saveAsOpen}
                initialFilename={filename}
                onConfirm={confirmSaveAs}
                onCancel={() => setSaveAsOpen(false)}
            />
            <Toast message={toast} />
        </section>
    );
}

export default CodeView;