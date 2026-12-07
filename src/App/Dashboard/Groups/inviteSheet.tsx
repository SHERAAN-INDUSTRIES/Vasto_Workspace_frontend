import React, { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

function InviteSheet(): React.JSX.Element {
    const [selected, setSelected] = useState(0);
    return (
        <div>
            <h2 className="font-heading text-lg font-bold">Invite Members</h2>
            <div className="sticky top-0 mt-5 bg-ds-surface pb-3"><Input placeholder="Search people..." /></div>
            <div className="max-h-64 overflow-y-auto rounded-ds-card border border-ds-border">
                <label className="flex h-12 items-center border-b border-ds-border px-4 text-sm text-ds-primary">
                    <input type="checkbox" onChange={(event) => setSelected((count) => count + (event.target.checked ? 1 : -1))} className="mr-3 accent-vasto-blue" />Alex Morgan
                </label>
                <label className="flex h-12 items-center border-b border-ds-border px-4 text-sm text-ds-primary">
                    <input type="checkbox" onChange={(event) => setSelected((count) => count + (event.target.checked ? 1 : -1))} className="mr-3 accent-vasto-blue" />Jamie Chen
                </label>
                <label className="flex h-12 items-center px-4 text-sm text-ds-primary">
                    <input type="checkbox" onChange={(event) => setSelected((count) => count + (event.target.checked ? 1 : -1))} className="mr-3 accent-vasto-blue" />Sam Rivera
                </label>
            </div>
            <div className="mt-6 flex items-center justify-end gap-3">
                <span className="mr-auto rounded-full border border-ds-border px-3 py-1 text-xs text-ds-muted">Selected ({selected})</span>
                <Button variant="ghost">Cancel</Button>
                <Button variant="primary" disabled={selected === 0}>Send invites</Button>
            </div>
        </div>
    );
}

export default InviteSheet;
