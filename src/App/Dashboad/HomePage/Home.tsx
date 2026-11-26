import React from "react";
import type { WorkspaceView } from "../sidebar/Sidebar.tsx";


type BottomSheetType = "uploadFiles" | "createMeeting" | "createChatServer" | "createProject";


type Props = {
    activeView: WorkspaceView;
    onOpenSheet: (type: BottomSheetType) => void;
};


const panel = "rounded-panel border border-glass-border bg-[#091225]/90";
const title = "text-xl md:text-2xl font-heading font-bold";

function PageHeading({ name }: { name: string }) {
    return (
        <div className="mb-5">
            <h1 className={title}>{name}</h1>
            <p className="mt-1 text-xs text-text-muted">Workspace / {name}</p>
        </div>
    );
}

function HomeView({ onOpenSheet }: Pick<Props, "onOpenSheet">):React.JSX.Element{
    
    const stats = [
        { label: "Projects", value: "05" },
        { label: "Team members", value: "05" },
        { label: "Messages", value: "05" },
        { label: "Documents", value: "05" },
    ];
    const activities = ["Website redesign updated", "New team member joined", "Document shared", "Meeting scheduled"];

    // TODO: Replace with real workspace overview data from backend
    return (
        <section>
            {
                <PageHeading name="Home dashboard" />
            }
            <div className={`${panel} p-5 mb-4`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="font-heading font-bold">Welcome back</h2>
                        <p className="mt-2 text-sm text-text-secondary">Your workspace at a glance</p>
                    </div>
                    <button type="button" onClick={() => onOpenSheet("createProject")} className="h-10 px-4 rounded-input border border-vasto-blue/40 text-sm">Create project</button>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                {stats.map((stat) => (
                    <div key={stat.label} className={`${panel} p-4 h-28 flex flex-col justify-between`}>
                        <p className="text-sm text-text-secondary">{stat.label}</p>
                        <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-4">
                <div className={`${panel} p-4`}>
                    <h2 className="font-heading font-bold mb-4">Quick actions</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {["Ask AI", "Open editor", "Join meeting", "New document"].map((action) => (
                            <button key={action} type="button" className="h-12 rounded-input border border-glass-border text-left px-4 text-sm hover:border-vasto-blue/50">{action}</button>
                        ))}
                        <button type="button" onClick={() => onOpenSheet("uploadFiles")} className="h-12 rounded-input border border-glass-border text-left px-4 text-sm hover:border-vasto-blue/50">Upload files</button>
                    </div>
                </div>
                <div className={`${panel} p-4`}>
                    <h2 className="font-heading font-bold mb-4">Recent activity</h2>
                    <div className="space-y-3">
                        {activities.map((activity) => (
                            <div key={activity} className="h-10 border-b border-glass-border text-xs text-text-muted flex items-center gap-3">
                                <span className="h-2 w-2 rounded-full border border-vasto-cyan" />
                                {activity}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HomeView