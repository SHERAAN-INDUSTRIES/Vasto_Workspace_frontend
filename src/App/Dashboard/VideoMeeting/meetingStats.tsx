import React from "react";

function MeetingStats(): React.JSX.Element {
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
            <div className="rounded-ds-card border border-ds-border">
                <div className="flex items-center gap-3 border-b border-ds-border p-3">
                    <span className="flex h-12 w-12 flex-col items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan"><b className="text-sm">DEC</b><b>04</b></span>
                    <div className="min-w-0 flex-1"><p className="text-sm font-semibold">Team sync</p><p className="text-xs text-ds-muted">10:30 AM · 45 min</p></div>
                    <button type="button" className="text-sm font-semibold text-vasto-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">Join</button>
                </div>
                <div className="flex items-center gap-3 p-3">
                    <span className="flex h-12 w-12 flex-col items-center justify-center rounded-ds-card bg-ds-raised text-ds-muted"><b className="text-sm">DEC</b><b>06</b></span>
                    <div className="min-w-0 flex-1"><p className="text-sm font-semibold">Design review</p><p className="text-xs text-ds-muted">2:00 PM · 60 min</p></div>
                    <button type="button" className="text-sm font-semibold text-vasto-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">Join</button>
                </div>
            </div>
        </section>
    );
}

export default MeetingStats;
