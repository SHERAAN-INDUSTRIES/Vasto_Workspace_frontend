import React, { useRef } from "react";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    ariaLabel?: string;
};

function BottomSheet({ isOpen, onClose, children, ariaLabel = "Bottom sheet" }: Props): React.JSX.Element | null {
    const panelRef = useRef<HTMLElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    if (!isOpen) return null;

    function handleKeyDown(event: React.KeyboardEvent<HTMLElement>): void {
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
        <div className="fixed inset-0 z-[100] flex items-end justify-center">
            <button type="button" aria-label="Close bottom sheet" tabIndex={-1} className="absolute inset-0 bg-black/65 backdrop-blur-[2px]" onClick={onClose} />
            <section
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label={ariaLabel}
                onKeyDown={handleKeyDown}
                className="relative z-10 max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-t-ds-card border border-ds-border bg-ds-surface px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 shadow-[0_-16px_60px_rgba(0,0,0,0.5)] motion-safe:animate-[bottom-sheet-enter_240ms_ease-out]"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    ref={closeRef}
                    type="button"
                    autoFocus
                    aria-label="Close bottom sheet"
                    onClick={onClose}
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ds-border text-xl text-ds-muted transition-colors hover:bg-surface-tertiary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
                >
                    <span aria-hidden="true">&times;</span>
                </button>
                <div className="pr-12">{children}</div>
            </section>
        </div>
    );
}

export default BottomSheet;
