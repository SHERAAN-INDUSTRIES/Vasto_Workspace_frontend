import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faEllipsis, faPlus, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import type { BottomSheetType } from "../DashboardViews.tsx";
import GroupContainer from "./group/group";
import Button from "../ui/Button";

function ChatView({ onOpenSheet }: { onOpenSheet: (type: BottomSheetType) => void }): React.JSX.Element {
    const [privateMember, setPrivateMember] = useState<string | null>(null);

    if (privateMember) {
        return (
            <section className="flex h-[calc(100%-70px)] min-h-140 flex-col overflow-hidden rounded-ds-card border border-ds-border bg-ds-surface">
                <header className="flex h-16 shrink-0 items-center gap-3 border-b border-ds-border px-4">
                    <Button iconOnly variant="ghost" onClick={() => setPrivateMember(null)} aria-label="Back to group chat">
                        <FontAwesomeIcon icon={faArrowLeft} />
                    </Button>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-vasto-cyan/40 bg-vasto-blue/15 text-sm font-bold text-vasto-cyan">TM</span>
                    <div>
                        <h2 className="font-heading text-base font-bold">{privateMember}</h2>
                        <p className="text-xs text-ds-success">Active now</p>
                    </div>
                    <Button iconOnly variant="ghost" className="ml-auto" aria-label="Private chat menu"><FontAwesomeIcon icon={faEllipsis} /></Button>
                </header>
                <GroupContainer privateMember={privateMember} />
            </section>
        );
    }

    return (
        <section className="grid h-[calc(100%-70px)] min-h-140 grid-cols-[180px_minmax(0,1fr)_220px] gap-3 max-lg:grid-cols-[160px_minmax(0,1fr)] max-md:grid-cols-1">
            <aside className="rounded-ds-card border border-ds-border bg-ds-surface p-4 max-md:hidden">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-heading text-sm font-bold">Workspace</h2>
                    <Button iconOnly variant="ghost" onClick={() => onOpenSheet("createChatServer")} aria-label="Create server"><FontAwesomeIcon icon={faPlus} /></Button>
                </div>
                <button type="button" className="flex h-10 w-full items-center rounded-ds-card border border-vasto-blue/40 bg-vasto-blue/15 px-3 text-sm text-ds-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"># general</button>
                <button type="button" className="mt-1 flex h-10 w-full items-center rounded-ds-card px-3 text-sm text-ds-muted hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"># development</button>
                <button type="button" className="mt-1 flex h-10 w-full items-center rounded-ds-card px-3 text-sm text-ds-muted hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"># design</button>
                <button type="button" className="mt-1 flex h-10 w-full items-center rounded-ds-card px-3 text-sm text-ds-muted hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"># random</button>
            </aside>

            <div className="min-w-0 overflow-hidden rounded-ds-card border border-ds-border bg-ds-surface">
                <header className="flex h-16 items-center gap-3 border-b border-ds-border px-4">
                    <div>
                        <h2 className="font-heading text-base font-bold"># general</h2>
                        <p className="text-xs text-ds-muted">12 members</p>
                    </div>
                    <Button variant="ghost" onClick={() => onOpenSheet("inviteChatMembers")} className="ml-auto">
                        <FontAwesomeIcon icon={faUserPlus} /><span className="hidden sm:inline">Invite</span>
                    </Button>
                    <Button iconOnly variant="ghost" aria-label="Channel menu"><FontAwesomeIcon icon={faEllipsis} /></Button>
                </header>
                <GroupContainer />
            </div>

            <aside className="rounded-ds-card border border-ds-border bg-ds-surface p-4 max-lg:hidden">
                <h2 className="mb-3 font-heading text-sm font-bold">Members · 5</h2>
                <button type="button" onClick={() => setPrivateMember("Team member 1")} className="flex h-14 w-full items-center border-b border-ds-border text-left text-sm text-ds-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"><span className="mr-3 h-8 w-8 rounded-full border border-ds-border bg-ds-raised" />Team member 1</button>
                <button type="button" onClick={() => setPrivateMember("Team member 2")} className="flex h-14 w-full items-center border-b border-ds-border text-left text-sm text-ds-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"><span className="mr-3 h-8 w-8 rounded-full border border-ds-border bg-ds-raised" />Team member 2</button>
                <button type="button" onClick={() => setPrivateMember("Team member 3")} className="flex h-14 w-full items-center border-b border-ds-border text-left text-sm text-ds-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"><span className="mr-3 h-8 w-8 rounded-full border border-ds-border bg-ds-raised" />Team member 3</button>
                <button type="button" onClick={() => setPrivateMember("Team member 4")} className="flex h-14 w-full items-center border-b border-ds-border text-left text-sm text-ds-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"><span className="mr-3 h-8 w-8 rounded-full border border-ds-border bg-ds-raised" />Team member 4</button>
                <button type="button" onClick={() => setPrivateMember("Team member 5")} className="flex h-14 w-full items-center text-left text-sm text-ds-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"><span className="mr-3 h-8 w-8 rounded-full border border-ds-border bg-ds-raised" />Team member 5</button>
            </aside>
        </section>
    );
}

export default ChatView;