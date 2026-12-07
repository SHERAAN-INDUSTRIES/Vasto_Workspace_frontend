import React from "react";
import Field from "../ui/Field";
import Input from "../ui/Input";
import Button from "../ui/Button";

function JoinMeetingSheet(): React.JSX.Element {
    return (
        <div>
            <h2 className="font-heading text-xl font-bold">Join Meeting</h2>
            <p className="mt-1 text-sm text-text-muted">Enter the meeting code shared by your team.</p>
            <div className="mt-5"><Field label="Meeting ID or code" hint="Paste a code such as VASTO-4821."><Input placeholder="VASTO-4821" /></Field></div>
            <div className="mt-6 flex justify-end gap-3">
                <Button variant="ghost">Cancel</Button>
                <Button variant="primary">Join meeting</Button>
            </div>
        </div>
    );
}

export default JoinMeetingSheet;
