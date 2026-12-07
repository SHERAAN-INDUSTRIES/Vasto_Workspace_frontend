import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    iconOnly?: boolean;
};

function Button({
    variant = "secondary",
    iconOnly = false,
    className = "",
    type = "button",
    ...props
}: Props): React.JSX.Element {
    const variants = {
        primary: "border border-vasto-blue/50 bg-vasto-blue text-white hover:bg-vasto-electric active:translate-y-px",
        secondary: "border border-ds-border bg-ds-raised text-ds-primary hover:bg-surface-tertiary active:translate-y-px",
        ghost: "border border-transparent bg-transparent text-text-secondary hover:bg-surface-tertiary hover:text-white active:translate-y-px",
        danger: "border border-ds-danger/40 bg-ds-danger/10 text-ds-danger hover:bg-ds-danger/20 active:translate-y-px",
    };

    return (
        <button
            type={type}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-ds-card px-4 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent ${iconOnly ? "w-10 px-0" : ""} ${variants[variant]} ${className}`}
            {...props}
        />
    );
}

export default Button;
