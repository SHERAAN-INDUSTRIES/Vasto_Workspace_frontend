import React from "react";
import type {WorkspaceView} from "../sidebar/Sidebar.tsx";
import type {BottomSheetType} from "../DashboardViews.tsx";

const title = "text-xl md:text-2xl font-heading font-bold";
const panel = "rounded-panel border border-glass-border bg-[#091225]/90";

type Props = {
    activeView: WorkspaceView;
    onOpenSheet: (type: BottomSheetType) => void;
};

function PageHeading({ name }: { name: string }):React.JSX.Element {
    return (
        <div className="mb-5">
            <h1 className={title}>{name}</h1>
            <p className="mt-1 text-xs text-text-muted">Workspace / {name}</p>
        </div>
    );
}


function MeetingsView({ onOpenSheet }: Pick<Props, "onOpenSheet">):React.JSX.Element {
    // TODO: Replace with real data from backend
    const participants = ["Participant 1", "Participant 2", "Participant 3", "Participant 4"];
    return (
        <section>
            <PageHeading name="Video Meetings" />
            <div className="mb-4 flex justify-end">
                <button type="button" onClick={() => onOpenSheet("createMeeting")} className="h-10 px-4 rounded-input border border-vasto-blue/40 text-sm">Create a meeting</button>
            </div>
            <div className="grid lg:grid-cols-[1fr_260px] gap-4">
                <div className={`${panel} p-5`}>
                    <h2 className="font-heading font-bold mb-5">Team meeting · 4 participants</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {participants.map((participant) => (
                            <div key={participant} className="h-37.5 md:h-47.5 rounded-input border border-glass-border bg-surface/50 flex items-end p-3 text-sm">{participant}</div>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-3 mt-5">
                        {["Mute", "Camera", "Share", "Chat", "Leave"].map((action) => (
                            <button key={action} type="button" className="h-10 px-5 rounded-input border border-glass-border text-sm">{action}</button>
                        ))}
                    </div>
                </div>
                <aside className={`${panel} p-4`}>
                    <h2 className="font-heading font-bold mb-4">Participants</h2>
                    {participants.map((participant) => (
                        <div key={participant} className="h-14 flex items-center text-sm text-text-secondary border-b border-glass-border">
                            <span className="h-2 w-2 mr-3 rounded-full border border-vasto-cyan" />{participant}
                        </div>
                    ))}
                </aside>
            </div>
        </section>
    );
}

export default MeetingsView