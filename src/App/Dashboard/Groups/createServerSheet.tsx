import React, { useState } from "react";
import Field from "../ui/Field";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { persistChatGroup, type ChatGroup, CHAT_GROUP_CREATED_EVENT } from "./chatStorage";
import { socketClient } from "./socketClient";

type Props = {
    onCreated: () => void;
};

// [CHAT-IMPL] Existing server-creation sheet now persists a local group and notifies the chat view.
function CreateServerSheet({ onCreated }: Props): React.JSX.Element {
    const [name, setName] = useState("");
    const [error, setError] = useState<string | null>(null);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        const normalizedName = name.trim();
        if (!normalizedName) {
            setError("Enter a server name.");
            return;
        }

        const group: ChatGroup = {
            id: `group-${crypto.randomUUID()}`,
            name: normalizedName,
        };

        try {
            persistChatGroup(group);
            window.dispatchEvent(new CustomEvent(CHAT_GROUP_CREATED_EVENT, { detail: group }));
            socketClient.emit("create_group", group);
            setError(null);
            setName("");
            onCreated();
        } catch (submitError) {
            setError(submitError instanceof Error ? submitError.message : "Could not create the chat group.");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2 className="font-heading text-xl font-bold">Create Server</h2>
            <p className="mt-1 text-sm text-text-muted">Create a new space for your team.</p>
            <div className="mt-5">
                <Field label="Server name" hint="Use a short, recognizable workspace name.">
                    <Input placeholder="My workspace" value={name} onChange={(event) => setName(event.target.value)} />
                </Field>
            </div>
            <div className="mt-4">
                <p className="mb-2 text-sm text-ds-primary">Server icon</p>
                <button type="button" className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-vasto-cyan/50 text-vasto-cyan">
                    <FontAwesomeIcon icon={faPlus} />
                </button>
            </div>
            {error ? <p role="alert" className="mt-3 text-sm text-ds-danger">{error}</p> : null}
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="ghost" type="button" onClick={onCreated}>Cancel</Button>
                <Button variant="primary" type="submit" disabled={!name.trim()}>Create server</Button>
            </div>
        </form>
    );
}

export default CreateServerSheet;
