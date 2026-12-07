import React from "react";

type Props = {
    message: string;
    tone?: "neutral" | "success";
};

function Toast({ message, tone = "success" }: Props): React.JSX.Element | null {
    if (!message) return null;
    return (
        <div role="status" className={`fixed bottom-5 right-5 z-[120] rounded-ds-card border px-4 py-3 text-sm shadow-[0_12px_40px_rgba(0,0,0,0.35)] ${tone === "success" ? "border-ds-success/40 bg-ds-success/15 text-ds-success" : "border-ds-border bg-ds-raised text-ds-primary"}`}>
            {message}
        </div>
    );
}

export default Toast;
