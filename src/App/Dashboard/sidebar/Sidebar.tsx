import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faRobot,faFile, faVideo, faComments, faFileLines, faFolder, faEllipsis, faDollar } from "@fortawesome/free-solid-svg-icons";
import logo from "../../../assets/brand/vasto-transparent.png";

export type WorkspaceView = "Home" | "Spack" | "Code Editor" | "Video Meetings" | "Group Chat" | "Documents" | "Projects" | "More";

type SidebarProps = {
    activeView: WorkspaceView;
    onNavigate: (view: WorkspaceView) => void;
};

function Sidebar({ activeView, onNavigate }: SidebarProps): React.JSX.Element {
    return (
        <div className="h-full rounded-panel border border-glass-border bg-glass/75 p-3 flex flex-col">
            <div className="h-17 flex items-center gap-3 px-2">
                <img src={logo} alt="Vasto" className="h-10 w-10" />
                <div>
                    <h1 className="font-heading text-lg font-bold">VASTO</h1>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-vasto-cyan">Workspace</p>
                </div>
            </div>
            <div className="h-px bg-glass-border mx-2 mb-3" />

            <nav className="flex-1 space-y-1">
                <button type="button" onClick={() => onNavigate("Home")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "Home" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faHouse} className="w-4" /><span>Home</span></button>
                <button type="button" onClick={() => onNavigate("Spack")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "Spack" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faRobot} className="w-4" /><span>Spack</span></button>
                <button type="button" onClick={() => onNavigate("Code Editor")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "Code Editor" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faFileLines} className="w-4" /><span>Text Editor</span></button>
                <button type="button" onClick={() => onNavigate("Video Meetings")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "Video Meetings" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faVideo} className="w-4" /><span>Video Meetings</span></button>
                <button type="button" onClick={() => onNavigate("Group Chat")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "Group Chat" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faComments} className="w-4" /><span>Group Chat</span></button>
                <button type="button" onClick={() => onNavigate("Documents")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "Documents" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faFile} className="w-4" /><span>Documents</span></button>
                <button type="button" onClick={() => onNavigate("Projects")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "Projects" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faFolder} className="w-4" /><span>Projects</span></button>
                <button type="button" onClick={() => onNavigate("More")} className={`w-full h-11 px-3 rounded-input flex items-center gap-3 text-sm ${activeView === "More" ? "border border-vasto-blue/50 bg-vasto-blue/20 text-white" : "border border-transparent text-text-secondary hover:bg-surface-tertiary"}`}><FontAwesomeIcon icon={faEllipsis} className="w-4" /><span>More</span></button>
            </nav>

            <div className="mt-auto rounded-input border border-glass-border bg-[#09142a] p-3">
                <p className="text-sm font-semibold">Pro workspace</p>
                <p className="mt-1 text-[11px] leading-relaxed text-text-muted">Unlock AI agents, unlimited documents and team groups.</p>
                <button type="button" className="mt-3 h-9 w-full rounded-input bg-vasto-blue/15 border border-vasto-blue/30 text-sm cursor-pointer hover:-translate-y-1.5 transition-transform">
                    <FontAwesomeIcon icon={faDollar} className="mr-2" /> Upgrade now
                </button>
            </div>
        </div>
    );
}

export default Sidebar;