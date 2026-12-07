import React, { useState } from "react";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";
import Input from "../ui/Input";
import Button from "../ui/Button";

type Props = {
    isOpen: boolean;
    initialFilename: string;
    onConfirm: (filename: string) => void;
    onCancel: () => void;
};

function SaveAsDialog({ isOpen, initialFilename, onConfirm, onCancel }: Props): React.JSX.Element {
    const [filename, setFilename] = useState(initialFilename);
    const [error, setError] = useState("");

    function confirm(): void {
        const cleaned = filename.trim();
        if (!cleaned) {
            setError("Enter a filename.");
            return;
        }
        setError("");
        onConfirm(cleaned);
    }

    return (
        <Dialog isOpen={isOpen} onClose={onCancel} title="Save As">
            <div className="mt-5">
                <Field label="Filename" hint="Include an extension, such as .txt or .tsx." error={error}>
                    <Input value={filename} onChange={(event) => setFilename(event.target.value)} placeholder="untitled.txt" autoFocus />
                </Field>
            </div>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="ghost" onClick={onCancel}>Cancel</Button>
                <Button variant="primary" onClick={confirm}>Save</Button>
            </div>
        </Dialog>
    );
}

export default SaveAsDialog;
