import React from "react";

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

function Textarea({ className = "", ...props }: Props): React.JSX.Element {
    return (
        <textarea
            className={`w-full resize-none rounded-ds-card border border-ds-border bg-ds-surface px-3 py-3 text-sm text-ds-primary outline-none placeholder:text-ds-muted focus:border-ds-accent focus-visible:ring-2 focus-visible:ring-ds-accent/30 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
            {...props}
        />
    );
}

export default Textarea;
