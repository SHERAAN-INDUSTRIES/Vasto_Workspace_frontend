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

function ProjectsView({ onOpenSheet }: Pick<Props, "onOpenSheet">) {
    // TODO: Replace mock projects with real project records
    return (
        <section>
            <PageHeading name="Projects" />
            <div className="flex justify-end mb-4">
                <button type="button" onClick={() => onOpenSheet("createProject")} className="h-10 px-4 rounded-input border border-vasto-blue/40 text-sm">Create project</button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className={`${panel} p-5`}><h2 className="font-heading font-bold">Website redesign</h2><p className="mt-8 text-sm text-text-muted">Project description / team</p><div className="mt-8 flex items-center gap-4"><span className="text-xs text-text-muted">Progress</span><div className="h-2 flex-1 rounded-full bg-surface-tertiary"><div className="h-full w-[68%] rounded-full bg-vasto-blue" /></div></div><div className="flex justify-end mt-6"><button type="button" className="h-9 px-4 rounded-input border border-glass-border text-sm">Open project</button></div></div>
                <div className={`${panel} p-5`}><h2 className="font-heading font-bold">AI chatbot</h2><p className="mt-8 text-sm text-text-muted">Project description / team</p><div className="mt-8 flex items-center gap-4"><span className="text-xs text-text-muted">Progress</span><div className="h-2 flex-1 rounded-full bg-surface-tertiary"><div className="h-full w-[54%] rounded-full bg-vasto-blue" /></div></div><div className="flex justify-end mt-6"><button type="button" className="h-9 px-4 rounded-input border border-glass-border text-sm">Open project</button></div></div>
                <div className={`${panel} p-5`}><h2 className="font-heading font-bold">Mobile app</h2><p className="mt-8 text-sm text-text-muted">Project description / team</p><div className="mt-8 flex items-center gap-4"><span className="text-xs text-text-muted">Progress</span><div className="h-2 flex-1 rounded-full bg-surface-tertiary"><div className="h-full w-[72%] rounded-full bg-vasto-blue" /></div></div><div className="flex justify-end mt-6"><button type="button" className="h-9 px-4 rounded-input border border-glass-border text-sm">Open project</button></div></div>
                <div className={`${panel} p-5`}><h2 className="font-heading font-bold">Team portal</h2><p className="mt-8 text-sm text-text-muted">Project description / team</p><div className="mt-8 flex items-center gap-4"><span className="text-xs text-text-muted">Progress</span><div className="h-2 flex-1 rounded-full bg-surface-tertiary"><div className="h-full w-[41%] rounded-full bg-vasto-blue" /></div></div><div className="flex justify-end mt-6"><button type="button" className="h-9 px-4 rounded-input border border-glass-border text-sm">Open project</button></div></div>
            </div>
        </section>
    );
}

export default ProjectsView