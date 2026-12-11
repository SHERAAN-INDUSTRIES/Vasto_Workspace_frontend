import React from "react";
import type { ScheduledMeeting } from "./meetingStorage";

type Props = {
    meetings: ScheduledMeeting[];
    onJoinMeeting: (meeting: ScheduledMeeting) => void;
    onInviteMeeting: (meeting: ScheduledMeeting) => void;
    onCancelMeeting: (meetingId: string) => void;
};

function MeetingStats({ meetings, onJoinMeeting, onInviteMeeting, onCancelMeeting }: Props): React.JSX.Element {
    return (
        <section className="rounded-ds-card border border-ds-border bg-ds-surface p-4">
            <h2 className="mb-4 font-heading text-base font-bold">Meeting Summary</h2>
            <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-ds-card border border-ds-border bg-ds-raised p-4">
                    <p className="font-heading text-3xl font-bold">4</p>
                    <p className="mt-1 text-sm text-ds-primary">Meetings created</p>
                    <p className="mt-1 text-xs text-ds-muted">This week</p>
                </div>
                <div className="rounded-ds-card border border-ds-border bg-ds-raised p-4">
                    <p className="font-heading text-3xl font-bold">2h</p>
                    <p className="mt-1 text-sm text-ds-primary">Scheduled time</p>
                    <p className="mt-1 text-xs text-ds-muted">Next 7 days</p>
                </div>
                <div className="rounded-ds-card border border-ds-border bg-ds-raised p-4">
                    <p className="font-heading text-3xl font-bold">12</p>
                    <p className="mt-1 text-sm text-ds-primary">Participants</p>
                    <p className="mt-1 text-xs text-ds-muted">Across meetings</p>
                </div>
            </div>
            <h3 className="mb-3 mt-5 text-sm font-semibold">Upcoming</h3>
            <div className="max-h-80 space-y-2 overflow-y-auto rounded-ds-card border border-ds-border p-2">
                {meetings.length === 0 ? (
                    <p className="p-3 text-sm text-ds-muted">No meetings scheduled yet.</p>
                ) : meetings.map((meeting) => (
                    <article key={meeting.id} className="flex flex-wrap items-center gap-3 rounded-ds-card bg-ds-raised p-3">
                        <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan">
                            <b className="text-xs">{new Date(meeting.scheduledAt).toLocaleDateString([], { month: "short" }).toUpperCase()}</b>
                            <b>{new Date(meeting.scheduledAt).getDate()}</b>
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">{meeting.title}</p>
                            <p className="text-xs text-ds-muted">
                                {new Date(meeting.scheduledAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button type="button" onClick={() => onJoinMeeting(meeting)} className="text-sm font-semibold text-vasto-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">Join</button>
                            <button type="button" onClick={() => onInviteMeeting(meeting)} aria-label={`Invite to ${meeting.title}`} className="text-sm font-semibold text-vasto-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">Invite</button>
                            <button type="button" onClick={() => onCancelMeeting(meeting.id)} aria-label={`Cancel ${meeting.title}`} className="text-sm font-semibold text-ds-danger focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">Cancel</button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default MeetingStats;
