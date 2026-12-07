import React from "react";

type Props = {
    label: string;
    hint?: string;
    error?: string;
    children: React.ReactNode;
};

function Field({ label, hint, error, children }: Props): React.JSX.Element {
    return (
        <label className="block">
            <span className="mb-2 block text-sm font-medium text-ds-primary">{label}</span>
            {children}
            {error ? (
                <span className="mt-2 block text-xs text-ds-danger">{error}</span>
            ) : hint ? (
                <span className="mt-2 block text-xs text-ds-muted">{hint}</span>
            ) : null}
        </label>
    );
}

export default Field;
