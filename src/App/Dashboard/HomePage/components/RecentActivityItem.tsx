import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
    faCircleDot,
    faCommentDots,
    faFolderPlus,
    faPen,
    faRightToBracket,
    faTrash,
    faUpload,
} from "@fortawesome/free-solid-svg-icons";
import type { WorkspaceView } from "../../sidebar/Sidebar";

export type ActivityAction = "create" | "update" | "delete" | "login" | "upload" | "comment" | "other";

export type ActivityActor = {
    id: string;
    name: string;
    profileImg?: string | null;
};

export type RecentActivity = {
    id: string;
    type: ActivityAction;
    description: string;
    occurredAt: string;
    actor?: ActivityActor | null;
    destination?: WorkspaceView;
};

const ACTION_ICONS: Record<ActivityAction, IconDefinition> = {
    create: faFolderPlus,
    update: faPen,
    delete: faTrash,
    login: faRightToBracket,
    upload: faUpload,
    comment: faCommentDots,
    other: faCircleDot,
};

const timeFormatter = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
const dateFormatter = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" });
const relativeFormatter = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

function formatRelativeTime(value: string, now = new Date()): string {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Time unavailable";

    const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (
        date.getFullYear() === yesterday.getFullYear()
        && date.getMonth() === yesterday.getMonth()
        && date.getDate() === yesterday.getDate()
    ) {
        return `Yesterday at ${timeFormatter.format(date)}`;
    }

    const differenceSeconds = (date.getTime() - now.getTime()) / 1000;
    if (Math.abs(differenceSeconds) < 60) return "Just now";

    const units = [
        { seconds: 60, limit: 60 * 60, unit: "minute" as const },
        { seconds: 60 * 60, limit: 24 * 60 * 60, unit: "hour" as const },
        { seconds: 24 * 60 * 60, limit: 7 * 24 * 60 * 60, unit: "day" as const },
        { seconds: 7 * 24 * 60 * 60, limit: 30 * 24 * 60 * 60, unit: "week" as const },
        { seconds: 30 * 24 * 60 * 60, limit: 365 * 24 * 60 * 60, unit: "month" as const },
    ];

    for (const { seconds, limit, unit } of units) {
        if (Math.abs(differenceSeconds) < limit) {
            return relativeFormatter.format(Math.round(differenceSeconds / seconds), unit);
        }
    }

    return dateFormatter.format(date);
}

function getInitials(name: string): string {
    return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0].toUpperCase()).join("") || "?";
}

function ActivityContent({
    activity,
    currentUserId,
}: {
    activity: RecentActivity;
    currentUserId?: string;
}): React.JSX.Element {
    const [failedImage, setFailedImage] = useState<string | null>(null);
    const actor = activity.actor && activity.actor.id !== currentUserId ? activity.actor : null;
    const actorImage = actor?.profileImg?.trim() || "";

    return (
        <>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-vasto-cyan/30 bg-vasto-blue/15 text-vasto-cyan" aria-hidden="true">
                <FontAwesomeIcon icon={ACTION_ICONS[activity.type]} />
            </span>
            <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-text-primary">{activity.description}</span>
                {actor && (
                    <span className="mt-1 flex items-center gap-2 text-xs text-text-muted">
                        {actorImage && failedImage !== actorImage ? (
                            <img
                                src={actorImage}
                                alt=""
                                onError={() => setFailedImage(actorImage)}
                                className="h-5 w-5 rounded-full object-cover"
                            />
                        ) : (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[9px] font-semibold" aria-hidden="true">
                                {getInitials(actor.name)}
                            </span>
                        )}
                        <span>{actor.name}</span>
                    </span>
                )}
            </span>
            <time className="shrink-0 text-right text-xs text-text-muted" dateTime={activity.occurredAt}>
                {formatRelativeTime(activity.occurredAt)}
            </time>
        </>
    );
}

export default function RecentActivityItem({
    activity,
    currentUserId,
    onNavigate,
}: {
    activity: RecentActivity;
    currentUserId?: string;
    onNavigate: (view: WorkspaceView) => void;
}): React.JSX.Element {
    const className = "flex min-h-14 w-full items-center gap-3 rounded-input border-b border-glass-border px-2 py-2 text-left transition-colors last:border-b-0";
    const destination = activity.destination;

    if (destination) {
        return (
            <button
                type="button"
                aria-label={`Open activity: ${activity.description}`}
                onClick={() => onNavigate(destination)}
                className={`${className} hover:bg-white/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent`}
            >
                <ActivityContent activity={activity} currentUserId={currentUserId} />
            </button>
        );
    }

    return (
        <div className={className}>
            <ActivityContent activity={activity} currentUserId={currentUserId} />
        </div>
    );
}
