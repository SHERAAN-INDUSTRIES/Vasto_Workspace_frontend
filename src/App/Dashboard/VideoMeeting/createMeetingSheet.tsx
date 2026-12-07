import React from "react";
import Field from "../ui/Field";
import Input from "../ui/Input";
import Button from "../ui/Button";

function CreateMeetingSheet(): React.JSX.Element {
    return (
        <div>
            <h2 className="font-heading text-xl font-bold">Create Meeting</h2>
            <p className="mt-1 text-sm text-text-muted">Schedule a team meeting.</p>
            <div className="mt-5"><Field label="Meeting title"><Input placeholder="Team sync" /></Field></div>
            <label className="mt-4 block text-sm text-text-secondary">
                Date and time
                <input type="datetime-local" defaultValue="2026-12-04T10:30" className="mt-2 h-11 w-full rounded-input border border-glass-border bg-[#060e20] px-3 text-text-primary outline-none focus:border-vasto-blue" />
            </label>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="ghost">Cancel</Button>
                <Button variant="primary">Create meeting</Button>
            </div>
        </div>
    );
}

export default CreateMeetingSheet;
