import React from "react";
import Field from "../ui/Field";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

function CreateServerSheet(): React.JSX.Element {
    return (
        <div>
            <h2 className="font-heading text-xl font-bold">Create Server</h2>
            <p className="mt-1 text-sm text-text-muted">Create a new space for your team.</p>
            <div className="mt-5">
                <Field label="Server name" hint="Use a short, recognizable workspace name.">
                    <Input placeholder="My workspace" />
                </Field>
            </div>
            <div className="mt-4">
                <p className="mb-2 text-sm text-ds-primary">Server icon</p>
                <button type="button" className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-vasto-cyan/50 text-vasto-cyan">
                    <FontAwesomeIcon icon={faPlus} />
                </button>
            </div>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="ghost">Cancel</Button>
                <Button variant="primary">Create server</Button>
            </div>
        </div>
    );
}

export default CreateServerSheet;
