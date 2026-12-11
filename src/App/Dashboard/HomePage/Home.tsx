import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCalendar, faCode, faFolderPlus, faRobot, faUpload } from "@fortawesome/free-solid-svg-icons";
import type { WorkspaceView } from "../sidebar/Sidebar.tsx";
import RecentActivityItem, { type RecentActivity } from "./components/RecentActivityItem";
import { UserProfileCard, type UserProfile } from "./components/UserProfileCard";

// TODO: Connect owner-provided profile/activity data and Profile/Activity destinations when they exist; do not fetch from this UI.
type BottomSheetType = "uploadFiles" | "createMeeting" | "joinMeeting" | "createChatServer" | "inviteChatMembers" | "createProject";

export type RecentActivityFeedState =
    | { status: "loading" }
    | { status: "error"; message?: string }
    | { status: "ready"; items: readonly RecentActivity[] };

type Props = {
    onOpenSheet: (type: BottomSheetType) => void;
    onNavigate: (view: WorkspaceView) => void;
    profile?: UserProfile | null;
    currentUserId?: string;
    activityFeed?: RecentActivityFeedState;
    onRetryActivity?: () => void;
};

const panel = "rounded-panel border border-glass-border bg-[#091225]/90";

function RecentActivitySection({
    feed,
    currentUserId,
    onNavigate,
    onRetry,
}: {
    feed: RecentActivityFeedState;
    currentUserId?: string;
    onNavigate: (view: WorkspaceView) => void;
    onRetry?: () => void;
}): React.JSX.Element {
    const recentItems = feed.status === "ready"
        ? [...feed.items]
            .sort((left, right) => Date.parse(right.occurredAt) - Date.parse(left.occurredAt))
            .slice(0, 8)
        : [];

    return (
        <section className={`${panel} min-w-0 p-5`} aria-labelledby="recent-activity-heading">
            <div className="mb-4 flex items-center justify-between">
                <h2 id="recent-activity-heading" className="font-heading font-bold">Recent activity</h2>
                <span className="text-xs text-text-muted">Latest updates</span>
            </div>

            {feed.status === "loading" && (
                <div className="space-y-3" role="status" aria-label="Loading recent activity" aria-busy="true">
                    {Array.from({ length: 4 }, (_, index) => (
                        <div key={index} className="flex h-12 animate-pulse items-center gap-3 border-b border-glass-border" aria-hidden="true">
                            <span className="h-8 w-8 rounded-full bg-white/10" />
                            <span className="h-3 flex-1 rounded bg-white/10" />
                            <span className="h-3 w-16 rounded bg-white/10" />
                        </div>
                    ))}
                </div>
            )}

            {feed.status === "error" && (
                <div className="rounded-input border border-ds-danger/30 bg-ds-danger/10 p-4" role="alert">
                    <p className="text-sm text-text-secondary">
                        {feed.message || "Recent activity is unavailable right now."}
                    </p>
                    {onRetry && (
                        <button
                            type="button"
                            onClick={onRetry}
                            aria-label="Retry loading recent activity"
                            className="mt-3 rounded-input border border-ds-border px-3 py-2 text-sm font-semibold hover:bg-surface-tertiary focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
                        >
                            Retry
                        </button>
                    )}
                </div>
            )}

            {feed.status === "ready" && recentItems.length === 0 && (
                <p className="rounded-input border border-glass-border bg-white/[0.02] px-4 py-5 text-sm text-text-muted">
                    No recent activity yet — your actions will appear here.
                </p>
            )}

            {feed.status === "ready" && recentItems.length > 0 && (
                <ul className="space-y-1">
                    {recentItems.map((activity) => (
                        <li key={activity.id}>
                            <RecentActivityItem
                                activity={activity}
                                currentUserId={currentUserId}
                                onNavigate={onNavigate}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

function HomeView({
    onOpenSheet,
    onNavigate,
    profile,
    currentUserId,
    activityFeed = { status: "ready", items: [] },
    onRetryActivity,
}: Props): React.JSX.Element {
    return (
        <section className="space-y-4">
            <UserProfileCard profile={profile} onCreateProject={() => onOpenSheet("createProject")} />

            <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
                <section className={`${panel} min-w-0 p-5`} aria-labelledby="quick-actions-heading">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 id="quick-actions-heading" className="font-heading font-bold">Quick actions</h2>
                        <span className="text-xs text-text-muted">Jump to a workspace</span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                        <button
                            type="button"
                            onClick={() => onNavigate("Spack")}
                            aria-label="Ask AI"
                            className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-vasto-blue/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
                        >
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faRobot} /></span>
                            <span className="font-semibold">Ask AI</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            type="button"
                            onClick={() => onNavigate("Code Editor")}
                            aria-label="Open code editor"
                            className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-vasto-blue/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
                        >
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faCode} /></span>
                            <span className="font-semibold">Open editor</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            type="button"
                            onClick={() => onNavigate("Video Meetings")}
                            aria-label="Open video meetings"
                            className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-vasto-blue/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
                        >
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faCalendar} /></span>
                            <span className="font-semibold">Join meeting</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            type="button"
                            onClick={() => onNavigate("Documents")}
                            aria-label="Open documents"
                            className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-vasto-blue/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent"
                        >
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faFolderPlus} /></span>
                            <span className="font-semibold">New document</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                            type="button"
                            onClick={() => onOpenSheet("uploadFiles")}
                            aria-label="Upload files"
                            className="group flex h-14 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-vasto-blue/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent sm:col-span-2"
                        >
                            <span className="mr-3 flex h-9 w-9 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><FontAwesomeIcon icon={faUpload} /></span>
                            <span className="font-semibold">Upload files</span><FontAwesomeIcon icon={faArrowRight} className="ml-auto text-ds-muted transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </section>

                <RecentActivitySection
                    feed={activityFeed}
                    currentUserId={currentUserId}
                    onNavigate={onNavigate}
                    onRetry={onRetryActivity}
                />
            </div>
        </section>
    );
}

export default HomeView;
