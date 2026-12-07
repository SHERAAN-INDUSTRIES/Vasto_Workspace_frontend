import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCalendar, faCode, faFolderPlus, faRobot, faUpload } from "@fortawesome/free-solid-svg-icons";
import type { WorkspaceView } from "../sidebar/Sidebar.tsx";

type BottomSheetType = "uploadFiles" | "createMeeting" | "joinMeeting" | "createChatServer" | "inviteChatMembers" | "createProject";

type Props = {
    activeView: WorkspaceView;
    onOpenSheet: (type: BottomSheetType) => void;
    onNavigate: (view: WorkspaceView) => void;
};

const panel = "rounded-panel border border-glass-border bg-[#091225]/90";

function HomeView({ onOpenSheet, onNavigate }: Pick<Props, "onOpenSheet" | "onNavigate">):React.JSX.Element{
    
    // TODO: Replace with real workspace overview data from backend
    return (
        <section>
            <div className={`${panel} relative mb-4 overflow-hidden p-5 md:p-6`}>
                <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-vasto-blue/10 blur-3xl" />
                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-vasto-cyan">Your workspace</p>
                        <h1 className="font-heading text-2xl font-bold md:text-3xl">Welcome back, Promise 👋</h1>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">Everything you need for your projects, meetings, files, and conversations is ready below.</p>
                    </div>
                    <button type="button" onClick={() => onOpenSheet("createProject")} className="h-11 shrink-0 rounded-ds-card border border-vasto-blue/50 bg-vasto-blue px-4 text-sm font-semibold text-white transition-all hover:bg-vasto-electric active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent">
                        <FontAwesomeIcon icon={faFolderPlus} className="mr-2" />Create project
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                <div className={`${panel} p-4 h-28 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Projects</p><p className="text-3xl font-bold">05</p></div>
                <div className={`${panel} p-4 h-28 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Team members</p><p className="text-3xl font-bold">05</p></div>
                <div className={`${panel} p-4 h-28 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Messages</p><p className="text-3xl font-bold">05</p></div>
                <div className={`${panel} p-4 h-28 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Documents</p><p className="text-3xl font-bold">05</p></div>
            </div>

            <div className="grid lg:grid-cols-[1.1fr_.9fr] gap-4">
                <div className={`${panel} p-5`}>
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="font-heading font-bold">Quick actions</h2>
                        <span className="text-xs text-text-muted">Jump to a workspace</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                        <button type="button" onClick={() => onNavigate("Spack")} className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:border-vasto-blue/50 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faRobot} /></span>
                            <span className="font-semibold">Ask AI</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button type="button" onClick={() => onNavigate("Code Editor")} className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:border-vasto-blue/50 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faCode} /></span>
                            <span className="font-semibold">Open editor</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button type="button" onClick={() => onNavigate("Video Meetings")} className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:border-vasto-blue/50 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faCalendar} /></span>
                            <span className="font-semibold">Join meeting</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button type="button" onClick={() => onNavigate("Documents")} className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:border-vasto-blue/50 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faFolderPlus} /></span>
                            <span className="font-semibold">New document</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button type="button" onClick={() => onOpenSheet("uploadFiles")} className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:border-vasto-blue/50 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent sm:col-span-2">
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faUpload} /></span>
                            <span className="font-semibold">Upload files</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>
                <div className={`${panel} p-4`}>
                    <h2 className="font-heading font-bold mb-4">Recent activity</h2>
                    <div className="space-y-3">
                        <div className="h-10 border-b border-glass-border text-xs text-text-muted flex items-center gap-3"><span className="h-2 w-2 rounded-full border border-vasto-cyan" />Website redesign updated</div>
                        <div className="h-10 border-b border-glass-border text-xs text-text-muted flex items-center gap-3"><span className="h-2 w-2 rounded-full border border-vasto-cyan" />New team member joined</div>
                        <div className="h-10 border-b border-glass-border text-xs text-text-muted flex items-center gap-3"><span className="h-2 w-2 rounded-full border border-vasto-cyan" />Document shared</div>
                        <div className="h-10 border-b border-glass-border text-xs text-text-muted flex items-center gap-3"><span className="h-2 w-2 rounded-full border border-vasto-cyan" />Meeting scheduled</div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HomeView