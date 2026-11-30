import React from "react";
import HomeView from "./HomePage/Home";
import AssistantView from "./WorkspaceAgent/Spack"
import ChatView from "./Groups/Group.jsx.tsx";
import CodeView from "./CodeEditor/CodeEditor.tsx";
import MeetingsView from "./VideoMeeting/VideoMeeting.tsx";
import DocumentsView from "./Documents/Documents.tsx";
import ProjectsView from "./Projects/Projects.tsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faMicrophone, faShareNodes, faComments, faFolder, faBell, faCalendar, faCode } from "@fortawesome/free-solid-svg-icons";
import type { WorkspaceView } from "./sidebar/Sidebar";

export type BottomSheetType = "uploadFiles" | "createMeeting" | "createChatServer" | "createProject";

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



function MoreView() {
    const tools = ["Task manager", "Calendar", "File storage", "Notifications", "Integrations", "Analytics", "Settings", "Custom apps"];
    const icons = [faFolder, faCalendar, faFolder, faBell, faShareNodes, faComments, faMicrophone, faCodeIcon];
    return (
        <section>
            <PageHeading name="More features" />
            <p className="text-sm text-text-muted mb-6">Add tools to your workspace as your team grows.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {tools.map((tool, index) => (
                    <div key={tool} className={`${panel} p-5`}>
                        <h2 className="font-heading font-bold">{tool}</h2>
                        <div className={"flex gap-2.5"}>
                            <FontAwesomeIcon icon={icons[index] ?? faFolder} className="mt-6 h-10 w-10 rounded-lg bg-surface-tertiary p-3 text-vasto-cyan" />
                            <button type="button" className="mt-8 text-sm text-vasto-cyan">Open tool  <FontAwesomeIcon icon={faArrowRight}/></button>
                        </div>
                    </div>
                    ))
                }
            </div>
        </section>
    );
}

const faCodeIcon = faCode;

export default function DashboardViews({ activeView, onOpenSheet }: Props): React.JSX.Element {
    if (activeView === "Spack") return <AssistantView />;
    if (activeView === "Code Editor") return <CodeView />;
    if (activeView === "Video Meetings") return <MeetingsView onOpenSheet={onOpenSheet} />;
    if (activeView === "Group Chat") return <ChatView onOpenSheet={onOpenSheet} />;
    if (activeView === "Documents") return <DocumentsView onOpenSheet={onOpenSheet} />;
    if (activeView === "Projects") return <ProjectsView onOpenSheet={onOpenSheet} />;
    if (activeView === "More") return <MoreView />;
    return <HomeView onOpenSheet={onOpenSheet} />;
}
