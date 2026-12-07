import React from "react";
import HomeView from "./HomePage/Home";
import AssistantView from "./WorkspaceAgent/Spack"
import ChatView from "./Groups/Group.jsx.tsx";
import CodeView from "./codeEditor/editor.tsx";
import MeetingsView from "./VideoMeeting/VideoMeeting.tsx";
import DocumentsView from "./Documents/Documents.tsx";
import ProjectsView from "./Projects/Projects.tsx";
import MoreView from "./more/moreTab.tsx";
import type { WorkspaceView } from "./sidebar/Sidebar";

export type BottomSheetType = "uploadFiles" | "createMeeting" | "joinMeeting" | "createChatServer" | "inviteChatMembers" | "createProject";

type Props = {
    activeView: WorkspaceView;
    onOpenSheet: (type: BottomSheetType) => void;
    onNavigate: (view: WorkspaceView) => void;
};

export default function DashboardViews({ activeView, onOpenSheet, onNavigate }: Props): React.JSX.Element {
    if (activeView === "Spack") return <AssistantView />;
    if (activeView === "Code Editor") return <CodeView />;
    if (activeView === "Video Meetings") return <MeetingsView onOpenSheet={onOpenSheet} />;
    if (activeView === "Group Chat") return <ChatView onOpenSheet={onOpenSheet} />;
    if (activeView === "Documents") return <DocumentsView onOpenSheet={onOpenSheet} />;
    if (activeView === "Projects") return <ProjectsView onOpenSheet={onOpenSheet} />;
    if (activeView === "More") return <MoreView />;
    return <HomeView onOpenSheet={onOpenSheet} onNavigate={onNavigate} />;
}
