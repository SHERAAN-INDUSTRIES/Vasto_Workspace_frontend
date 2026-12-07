import React from "react";

type Props = {
    line: number;
    column: number;
    dirty: boolean;
};

function StatusBar({ line, column, dirty }: Props): React.JSX.Element {
    return (
        <div className="flex h-8 shrink-0 items-center gap-3 border-t border-ds-border px-3 font-mono text-xs text-ds-muted">
            <span>Ln {line}, Col {column}</span>
            <span>UTF-8</span>
            <span className={dirty ? "text-warning" : "text-ds-success"}>{dirty ? "Unsaved" : "Saved"}</span>
            <span className="ml-auto">Spaces: 2</span>
        </div>
    );
}

export default StatusBar;
