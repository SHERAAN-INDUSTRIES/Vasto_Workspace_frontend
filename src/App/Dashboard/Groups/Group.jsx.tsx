import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faEllipsis, faPlus, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import type { BottomSheetType } from "../DashboardViews.tsx";
import GroupContainer from "./group/group";
import Button from "../ui/Button";
import GroupChatPanel from "./GroupChatPanel";
import {
    CHAT_GROUP_CREATED_EVENT,
    DEFAULT_CHAT_GROUPS,
    isChatGroupValue,
    loadChatGroups,
    persistChatGroup,
    type ChatGroup,
} from "./chatStorage";
import { socketClient } from "./socketClient";
import { usePrivateChat } from "./usePrivateChat";

function readInitialGroups(): { groups: ChatGroup[]; error: string | null } {
    try {
        return { groups: loadChatGroups(), error: null };
    } catch (error) {
        return {
            groups: DEFAULT_CHAT_GROUPS,
            error: error instanceof Error ? error.message : "Could not load saved chat groups.",
        };
    }
}

function ChatView({ onOpenSheet }: { onOpenSheet: (type: BottomSheetType) => void }): React.JSX.Element {
    const [privateMember, setPrivateMember] = useState<{ id: string; name: string } | null>(null);
    const [initialGroupState] = useState(readInitialGroups);
    const [groups, setGroups] = useState<ChatGroup[]>(initialGroupState.groups);
    const [selectedGroup, setSelectedGroup] = useState<ChatGroup>(initialGroupState.groups[0] ?? DEFAULT_CHAT_GROUPS[0]);
    const [groupError, setGroupError] = useState<string | null>(initialGroupState.error);
    const privateChat = usePrivateChat(privateMember);
    const members = [
        { id: "member_team_1", name: "Team member 1" },
        { id: "member_team_2", name: "Team member 2" },
        { id: "member_team_3", name: "Team member 3" },
        { id: "member_team_4", name: "Team member 4" },
        { id: "member_team_5", name: "Team member 5" },
    ];

    // [CHAT-IMPL] Restore local group metadata and join optimistically created or broadcast groups.
    useEffect(() => {
        const adoptGroup = (group: ChatGroup) => {
            try {
                persistChatGroup(group);
                setGroups((current) => current.some((existing) => existing.id === group.id)
                    ? current.map((existing) => existing.id === group.id ? group : existing)
                    : [...current, group]);
                setSelectedGroup(group);
                setGroupError(null);
            } catch (error) {
                setGroupError(error instanceof Error ? error.message : "Could not save the chat group.");
            }
        };
        const onLocalGroupCreated = (event: Event) => {
            const detail: unknown = event instanceof CustomEvent ? event.detail : null;
            if (isChatGroupValue(detail)) {
                adoptGroup(detail);
            }
        };
        const onRemoteGroupCreated = (group: unknown) => {
            if (isChatGroupValue(group)) {
                adoptGroup(group);
            }
        };

        window.addEventListener(CHAT_GROUP_CREATED_EVENT, onLocalGroupCreated);
        socketClient.on("group_created", onRemoteGroupCreated);
        return () => {
            window.removeEventListener(CHAT_GROUP_CREATED_EVENT, onLocalGroupCreated);
            socketClient.off("group_created", onRemoteGroupCreated);
        };
    }, []);

    if (privateMember) {
        return (
            <section className="flex h-[calc(100%-70px)] min-h-140 flex-col overflow-hidden rounded-ds-card border border-ds-border bg-ds-surface">
                <header className="flex h-16 shrink-0 items-center gap-3 border-b border-ds-border px-4">
                    <Button iconOnly variant="ghost" onClick={() => setPrivateMember(null)} aria-label="Back to group chat">
                        <FontAwesomeIcon icon={faArrowLeft} />
                    </Button>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-vasto-cyan/40 bg-vasto-blue/15 text-sm font-bold text-vasto-cyan">TM</span>
                    <div>
                        <h2 className="font-heading text-base font-bold">{privateMember.name}</h2>
                        <p className="text-xs text-ds-success">Active now</p>
                    </div>
                    <Button iconOnly variant="ghost" className="ml-auto" aria-label="Private chat menu"><FontAwesomeIcon icon={faEllipsis} /></Button>
                </header>
                {privateChat.storageError ? (
                    <p role="alert" className="border-b border-ds-border bg-ds-raised px-4 py-2 text-sm text-ds-danger">
                        Chat storage: {privateChat.storageError}
                    </p>
                ) : null}
                {privateChat.storageWarningPercent !== null ? (
                    <div role="status" className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-200">
                        Chat storage is almost full ({privateChat.storageWarningPercent}%).{" "}
                        <button type="button" className="underline underline-offset-2" onClick={() => void privateChat.clearCurrentConversation()}>
                            Clear conversation
                        </button>
                    </div>
                ) : null}
                <GroupContainer
                    messages={privateChat.messages}
                    typingName={privateChat.typingName}
                    connectionError={privateChat.connectionError}
                    onSend={privateChat.sendMessage}
                    onTyping={privateChat.updateTyping}
                />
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
                {groups.map((group) => (
                    <button
                        type="button"
                        key={group.id}
                        onClick={() => setSelectedGroup(group)}
                        className={`mt-1 flex h-10 w-full items-center rounded-ds-card px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent ${selectedGroup.id === group.id ? "border border-vasto-blue/40 bg-vasto-blue/15 text-ds-primary" : "text-ds-muted hover:bg-ds-raised"}`}
                    >
                        # {group.name}
                    </button>
                ))}
                {groupError ? <p role="alert" className="mt-3 text-xs text-ds-danger">{groupError}</p> : null}
            </aside>

            <div className="min-w-0 overflow-hidden rounded-ds-card border border-ds-border bg-ds-surface">
                <header className="flex h-16 items-center gap-3 border-b border-ds-border px-4">
                    <div>
                        <h2 className="font-heading text-base font-bold"># {selectedGroup.name}</h2>
                        <p className="text-xs text-ds-muted">12 members</p>
                    </div>
                    <Button variant="ghost" onClick={() => onOpenSheet("inviteChatMembers")} className="ml-auto">
                        <FontAwesomeIcon icon={faUserPlus} /><span className="hidden sm:inline">Invite</span>
                    </Button>
                    <Button iconOnly variant="ghost" aria-label="Channel menu"><FontAwesomeIcon icon={faEllipsis} /></Button>
                </header>
                <GroupChatPanel key={selectedGroup.id} group={selectedGroup} />
            </div>

            <aside className="rounded-ds-card border border-ds-border bg-ds-surface p-4 max-lg:hidden">
                <h2 className="mb-3 font-heading text-sm font-bold">Members · 5</h2>
                {members.map((member) => (
                    <button
                        type="button"
                        key={member.id}
                        onClick={() => setPrivateMember(member)}
                        className="flex h-14 w-full items-center border-b border-ds-border text-left text-sm text-ds-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
                    >
                        <span className="mr-3 h-8 w-8 rounded-full border border-ds-border bg-ds-raised" />
                        {member.name}
                    </button>
                ))}
            </aside>
        </section>
    );
}

export default ChatView;