import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faFolderOpen, faFloppyDisk } from "@fortawesome/free-solid-svg-icons";
import Button from "../ui/Button";

type Props = {
    filename: string;
    dirty: boolean;
    onSave: () => void;
    onSaveAs: () => void;
    onOpen: () => void;
    onDownload: () => void;
};

function Toolbar({ filename, dirty, onSave, onSaveAs, onOpen, onDownload }: Props): React.JSX.Element {
    return (
        <div className="flex min-h-14 shrink-0 items-center gap-2 border-b border-ds-border px-3">
            <div className="mr-auto min-w-0">
                <p className="truncate text-sm font-semibold text-ds-primary">
                    {filename || "Untitled"}{dirty ? " •" : ""}
                </p>
                <p className="text-xs text-ds-muted">{dirty ? "Unsaved changes" : "Saved locally"}</p>
            </div>
            <Button variant="ghost" onClick={onOpen} title="Open file (Ctrl/Cmd+O)">
                <FontAwesomeIcon icon={faFolderOpen} /><span className="hidden sm:inline">Open</span>
            </Button>
            <span className="mx-1 h-6 w-px bg-ds-border" />
            <Button variant="primary" onClick={onSave} disabled={!dirty} title="Save (Ctrl/Cmd+S)">
                <FontAwesomeIcon icon={faFloppyDisk} /><span className="hidden sm:inline">Save</span>
            </Button>
            <Button variant="ghost" onClick={onSaveAs} title="Save As (Ctrl/Cmd+Shift+S)">Save As…</Button>
            <Button variant="ghost" onClick={onDownload} title="Download">
                <FontAwesomeIcon icon={faDownload} /><span className="hidden sm:inline">Download</span>
            </Button>
        </div>
    );
}

export default Toolbar;
