import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

function Input({ className = "", ...props }: Props): React.JSX.Element {
    return (
        <input
            className={`h-11 w-full rounded-ds-card border border-ds-border bg-ds-surface px-3 text-sm text-ds-primary outline-none placeholder:text-ds-muted focus:border-ds-accent focus-visible:ring-2 focus-visible:ring-ds-accent/30 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
            {...props}
        />
    );
}

export default Input;
