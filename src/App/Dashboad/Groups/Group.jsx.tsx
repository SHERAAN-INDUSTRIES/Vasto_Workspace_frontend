import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus, faPaperPlane} from "@fortawesome/free-solid-svg-icons";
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

function ChatView({ onOpenSheet }: Pick<Props, "onOpenSheet">):React.JSX.Element {

    // TODO: Replace with real data from backend
    const channels = ["general", "development", "design", "random"];
    const messages = ["Message preview", "Project update attached", "Can we review this?", "The latest version is ready", "Thanks everyone"];
    return (
        <section>
            <PageHeading name="Group Chat" />
            <div className="grid grid-cols-[170px_1fr_210px] gap-4 min-h-140">
                <aside className={`${panel} p-4`}>
                    <h2 className="font-heading font-bold mb-5">Channels</h2>
                    {channels.map((channel) => <button key={channel} type="button" className="block h-10 text-sm text-text-secondary"># {channel}</button>)}
                    <button type="button" onClick={() => onOpenSheet("createChatServer")} className="mt-2 text-sm hover:text-text-primary transition-colors cursor-pointer text-text-muted"><FontAwesomeIcon icon={faPlus} className="mr-2" />Create channel</button>
                </aside>
                <div className={`${panel} p-4 flex flex-col`}>
                    <h2 className="font-heading font-bold mb-4"># general</h2>
                    <div className="space-y-3 flex-1">
                        {messages.map((message, index) => (
                            <div key={message} className={`${panel} p-4 text-sm text-text-secondary`}><strong className="text-text-primary">Member {index + 1}</strong> · {message}</div>
                        ))}
                    </div>
                    <div className={`${panel} h-auto py-3 px-4 flex items-center`}>
                        <textarea placeholder="Type a message..." className="flex-1 bg-transparent outline-none text-sm scrollbar-none h-auto" />
                        <button><FontAwesomeIcon icon={faPaperPlane} className="text-text-primary hover:-translate-y-1 transition-transform cursor-pointer"/></button>
                    </div>
                </div>
                <aside className={`${panel} p-4`}>
                    <h2 className="font-heading font-bold mb-4">Members</h2>
                    {Array.from({ length: 5 }, (_, index) => (
                        <div key={index} className="h-14 flex items-center text-sm text-text-secondary border-b border-glass-border"><span className="h-2 w-2 mr-3 rounded-full border border-vasto-cyan" />Team member {index + 1}</div>
                    ))}
                </aside>
            </div>
        </section>
    );
}

export default ChatView