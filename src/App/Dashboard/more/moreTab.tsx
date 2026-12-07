import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft, faMicrophone, faShareNodes, faComments, faFolder, faBell, faCalendar, faCode } from "@fortawesome/free-solid-svg-icons";
import Button from "../ui/Button";

function MoreView(): React.JSX.Element {
    const [activeTool, setActiveTool] = useState<string | null>(null);

    if (activeTool) {
        return (
            <section className="min-h-[calc(100%-70px)] rounded-ds-card border border-ds-border bg-ds-surface p-5">
                <Button variant="ghost" onClick={() => setActiveTool(null)}><FontAwesomeIcon icon={faArrowLeft} />Back to More</Button>
                <h1 className="mt-5 font-heading text-xl font-bold">{activeTool}</h1>
                <p className="mt-1 text-xs text-ds-muted">Workspace / More / {activeTool}</p>
                <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-ds-card border border-dashed border-ds-border bg-[#060e20]/60 p-5 text-center">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-ds-card border border-ds-border bg-ds-raised text-ds-accent">+</span>
                    <h2 className="text-base font-semibold">Configure {activeTool}</h2>
                    <p className="mt-1 text-sm text-ds-muted">This destination is ready for workspace configuration.</p>
                    <Button variant="primary" className="mt-4">Add setup</Button>
                </div>
            </section>
        );
    }

    return (
        <section>
            <h1 className="font-heading text-xl font-bold">More features</h1>
            <p className="mt-1 text-sm text-ds-muted mb-6">Add tools to your workspace as your team grows.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button type="button" onClick={() => setActiveTool("Task manager")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faFolder} /></span>
                    <h2 className="mt-5 font-heading font-bold">Task manager</h2><p className="mt-1 text-sm text-ds-muted">Plan work and track ownership.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
                <button type="button" onClick={() => setActiveTool("Calendar")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faCalendar} /></span>
                    <h2 className="mt-5 font-heading font-bold">Calendar</h2><p className="mt-1 text-sm text-ds-muted">Schedule team events.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
                <button type="button" onClick={() => setActiveTool("File storage")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faFolder} /></span>
                    <h2 className="mt-5 font-heading font-bold">File storage</h2><p className="mt-1 text-sm text-ds-muted">Organize shared documents.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
                <button type="button" onClick={() => setActiveTool("Notifications")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faBell} /></span>
                    <h2 className="mt-5 font-heading font-bold">Notifications</h2><p className="mt-1 text-sm text-ds-muted">Review workspace alerts.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
                <button type="button" onClick={() => setActiveTool("Integrations")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faShareNodes} /></span>
                    <h2 className="mt-5 font-heading font-bold">Integrations</h2><p className="mt-1 text-sm text-ds-muted">Connect external tools.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
                <button type="button" onClick={() => setActiveTool("Analytics")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faComments} /></span>
                    <h2 className="mt-5 font-heading font-bold">Analytics</h2><p className="mt-1 text-sm text-ds-muted">Understand team activity.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
                <button type="button" onClick={() => setActiveTool("Settings")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faMicrophone} /></span>
                    <h2 className="mt-5 font-heading font-bold">Settings</h2><p className="mt-1 text-sm text-ds-muted">Manage workspace preferences.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
                <button type="button" onClick={() => setActiveTool("Custom apps")} className="min-h-40 rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left shadow-[0_12px_40px_rgba(0,0,0,0.12)] transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-ds-accent">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faCode} /></span>
                    <h2 className="mt-5 font-heading font-bold">Custom apps</h2><p className="mt-1 text-sm text-ds-muted">Build tools for your team.</p><span className="mt-4 block text-sm font-semibold text-vasto-cyan">Open tool <FontAwesomeIcon icon={faArrowRight} /></span>
                </button>
            </div>
        </section>
    );
}

export default MoreView