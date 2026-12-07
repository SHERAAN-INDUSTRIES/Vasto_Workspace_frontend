import React, { useRef } from "react";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
};

function Dialog({ isOpen, onClose, title, children }: Props): React.JSX.Element | null {
    const panelRef = useRef<HTMLDivElement>(null);

    if (!isOpen) return null;

    function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>): void {
        if (event.key === "Escape") {
            onClose();
            return;
        }
        if (event.key !== "Tab" || !panelRef.current) return;
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]" onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onKeyDown={handleKeyDown}
                className="w-full max-w-md rounded-ds-card border border-ds-border bg-ds-surface p-6 shadow-[0_20px_70px_rgba(0,0,0,0.55)]"
            >
                <h2 className="font-heading text-lg font-bold text-ds-primary">{title}</h2>
                {children}
            </div>
        </div>
    );
}

export default Dialog;
