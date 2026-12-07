import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera, faLink, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type {BottomSheetType} from "../DashboardViews.tsx";
import MeetingStats from "./meetingStats";
import DeviceTest from "./deviceTest";

type Props = {
    onOpenSheet: (type: BottomSheetType) => void;
};

function MeetingsView({ onOpenSheet }: Props):React.JSX.Element {
    return (
        <section className="min-h-[calc(100%-70px)]">
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <button type="button" onClick={() => onOpenSheet("createMeeting")} className="flex min-h-36 items-center rounded-ds-card border border-vasto-blue/60 bg-vasto-blue p-5 text-left shadow-[0_12px_40px_rgba(8,123,255,0.18)] transition-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <span className="mr-4 flex h-12 w-12 items-center justify-center rounded-ds-card bg-white/15"><FontAwesomeIcon icon={faCamera} className="text-xl" /></span>
                    <span className="flex-1"><span className="block font-heading text-lg font-bold">Start a meeting</span><span className="mt-1 block text-sm text-white/75">Create an instant team room</span></span>
                    <FontAwesomeIcon icon={faArrowRight} />
                </button>
                <button type="button" onClick={() => onOpenSheet("joinMeeting")} className="flex min-h-36 items-center rounded-ds-card border border-ds-border bg-ds-raised p-5 text-left transition-colors hover:bg-surface-tertiary active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent">
                    <span className="mr-4 flex h-12 w-12 items-center justify-center rounded-ds-card border border-ds-border bg-ds-surface text-vasto-cyan"><FontAwesomeIcon icon={faLink} className="text-xl" /></span>
                    <span className="flex-1"><span className="block font-heading text-lg font-bold">Join a meeting</span><span className="mt-1 block text-sm text-ds-muted">Enter an invitation code</span></span>
                    <FontAwesomeIcon icon={faArrowRight} className="text-ds-muted" />
                </button>
            </div>
            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
                <MeetingStats />
                <DeviceTest />
            </div>
        </section>
    );
}

export default MeetingsView