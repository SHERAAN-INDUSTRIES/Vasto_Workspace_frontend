import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowLeft,
    faCamera,
    faCalendarPlus,
    faDesktop,
    faLink,
    faMicrophone,
    faMicrophoneSlash,
    faPaperPlane,
    faPause,
    faPhoneSlash,
    faPlay,
    faUserGroup,
    faVideo,
    faVideoSlash,
    faXmark,
} from "@fortawesome/free-solid-svg-icons";
import DeviceTest from "./deviceTest";
import MeetingStats from "./meetingStats";
import {
    createMeetingEmailUrl,
    createMeetingInviteUrl,
    loadScheduledMeetings,
    saveScheduledMeetings,
    type ScheduledMeeting,
} from "./meetingStorage";
import { useMeetingMedia } from "./useMeetingMedia";

type ActiveMeeting = {
    id: string;
    title: string;
    code: string;
};

type LocalChatMessage = {
    id: number;
    text: string;
    sentAt: string;
};

type InitialScheduledMeetings = {
    meetings: ScheduledMeeting[];
    error: string | null;
};

const MOCK_PARTICIPANTS = [
    { id: "local", name: "You", role: "You" },
    { id: "participant-1", name: "Alex Morgan", role: "Participant" },
    { id: "participant-2", name: "Jordan Lee", role: "Participant" },
];

function readInitialScheduledMeetings(): InitialScheduledMeetings {
    try {
        return { meetings: loadScheduledMeetings(), error: null };
    } catch (error) {
        return {
            meetings: [],
            error: error instanceof Error ? error.message : "Could not load scheduled meetings.",
        };
    }
}

function createMeetingCode(): string {
    return `VASTO-${Math.floor(1000 + Math.random() * 9000)}`;
}

function toLocalDateTimeInput(date: Date): string {
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
    return localDate.toISOString().slice(0, 16);
}

function formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
}

function MeetingsView(): React.JSX.Element {
    const [activeMeeting, setActiveMeeting] = useState<ActiveMeeting | null>(null);
    const [setupMode, setSetupMode] = useState<"create" | "join" | "schedule" | null>(() =>
        new URLSearchParams(window.location.search).has("meeting") ? "join" : null,
    );
    const [meetingTitle, setMeetingTitle] = useState("Team sync");
    const [meetingCode, setMeetingCode] = useState(() => new URLSearchParams(window.location.search).get("meeting") ?? "");
    const [scheduledDateTime, setScheduledDateTime] = useState(() => toLocalDateTimeInput(new Date(Date.now() + 60 * 60 * 1000)));
    const [scheduleState, setScheduleState] = useState(readInitialScheduledMeetings);
    const [formError, setFormError] = useState<string | null>(null);
    const [endedNotice, setEndedNotice] = useState(false);
    const [chatDraft, setChatDraft] = useState("");
    const [chatMessages, setChatMessages] = useState<LocalChatMessage[]>([]);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [previewPaused, setPreviewPaused] = useState(false);
    const [previewError, setPreviewError] = useState<string | null>(null);
    const [inviteTarget, setInviteTarget] = useState<Pick<ScheduledMeeting, "title" | "code"> | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const media = useMeetingMedia();
    const { startMedia, stopMedia, videoStream } = media;
    const scheduledMeetings = scheduleState.meetings;

    useEffect(() => {
        if (!activeMeeting) {
            return;
        }

        void startMedia();
        return stopMedia;
    }, [activeMeeting, startMedia, stopMedia]);

    useEffect(() => {
        if (!activeMeeting) {
            return;
        }

        const startedAt = Date.now();
        const timer = window.setInterval(() => {
            setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
        }, 1000);
        return () => window.clearInterval(timer);
    }, [activeMeeting]);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) {
            return;
        }

        video.srcObject = videoStream;
        if (videoStream && !previewPaused) {
            void video.play().catch(() => setPreviewError("Video preview could not start. Check your browser's media settings."));
        } else {
            video.pause();
        }
    }, [activeMeeting, videoStream, previewPaused]);

    function startMeeting(title: string, code: string): void {
        setElapsedSeconds(0);
        setActiveMeeting({
            id: `meeting-${Date.now()}`,
            title: title.trim() || "Instant meeting",
            code,
        });
        setSetupMode(null);
        setFormError(null);
        setEndedNotice(false);
        setChatMessages([]);
        setChatDraft("");
        setPreviewPaused(false);
        setPreviewError(null);
    }

    function saveSchedule(): void {
        const title = meetingTitle.trim();
        const scheduledAt = new Date(scheduledDateTime);
        if (!title) {
            setFormError("Enter a meeting title.");
            return;
        }
        if (!Number.isFinite(scheduledAt.getTime()) || scheduledAt.getTime() <= Date.now()) {
            setFormError("Choose a date and time in the future.");
            return;
        }

        const meeting: ScheduledMeeting = {
            id: `scheduled-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title,
            code: createMeetingCode(),
            scheduledAt: scheduledAt.toISOString(),
        };
        const meetings = [...scheduledMeetings, meeting]
            .sort((first, second) => Date.parse(first.scheduledAt) - Date.parse(second.scheduledAt));
        try {
            saveScheduledMeetings(meetings);
            setScheduleState({ meetings, error: null });
            setSetupMode(null);
            setFormError(null);
            setInviteTarget({ title: meeting.title, code: meeting.code });
        } catch (error) {
            setFormError(error instanceof Error ? error.message : "Could not save this meeting.");
        }
    }

    function cancelScheduledMeeting(meetingId: string): void {
        const meetings = scheduledMeetings.filter((meeting) => meeting.id !== meetingId);
        try {
            saveScheduledMeetings(meetings);
            setScheduleState({ meetings, error: null });
        } catch (error) {
            setScheduleState((current) => ({
                ...current,
                error: error instanceof Error ? error.message : "Could not cancel this meeting.",
            }));
        }
    }

    function submitMeetingSetup(event: React.FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        if (setupMode === "create") {
            startMeeting(meetingTitle, createMeetingCode());
            return;
        }
        if (setupMode === "schedule") {
            saveSchedule();
            return;
        }
        const normalizedCode = meetingCode.trim();
        if (!normalizedCode) {
            setFormError("Enter a meeting code to continue.");
            return;
        }
        startMeeting(`Meeting ${normalizedCode.toUpperCase()}`, normalizedCode.toUpperCase());
    }

    function leaveMeeting(): void {
        setActiveMeeting(null);
        setEndedNotice(true);
    }

    function togglePreview(): void {
        const video = videoRef.current;
        if (!video) {
            return;
        }
        if (previewPaused) {
            void video.play().then(() => {
                setPreviewPaused(false);
                setPreviewError(null);
            }).catch(() => setPreviewError("Video preview could not start. Check your browser's media settings."));
        } else {
            video.pause();
            setPreviewPaused(true);
        }
    }

    function sendChatMessage(event: React.FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        const text = chatDraft.trim();
        if (!text) {
            return;
        }
        setChatMessages((messages) => [
            ...messages,
            { id: Date.now() + messages.length, text, sentAt: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) },
        ]);
        setChatDraft("");
    }

    if (activeMeeting) {
        const mediaError = media.error?.message ?? previewError;
        const showVideo = Boolean(videoStream && (media.isScreenSharing || media.isCameraEnabled));

        return (
            <section data-testid="meeting-room" className="flex h-full min-h-0 flex-col gap-2 overflow-hidden">
                <header className="flex shrink-0 flex-wrap items-center gap-3 rounded-ds-card border border-ds-border bg-ds-surface px-4 py-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-ds-card bg-vasto-blue/15 text-vasto-cyan">
                        <FontAwesomeIcon icon={faCamera} />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h1 className="truncate font-heading text-base font-bold">{activeMeeting.title}</h1>
                        <p className="text-xs text-ds-muted">Code: {activeMeeting.code}</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-ds-border bg-ds-raised px-3 py-2 text-xs">
                        <span className="h-2 w-2 rounded-full bg-ds-success" />
                        <span>In meeting</span>
                        <span className="font-mono text-ds-muted">{formatDuration(elapsedSeconds)}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => setInviteTarget({ title: activeMeeting.title, code: activeMeeting.code })}
                        className="inline-flex h-10 items-center gap-2 rounded-ds-card border border-ds-border bg-ds-raised px-4 text-sm font-semibold text-ds-primary hover:bg-surface-tertiary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent"
                    >
                        <FontAwesomeIcon icon={faLink} />
                        Invite
                    </button>
                    <button
                        type="button"
                        onClick={leaveMeeting}
                        className="inline-flex h-10 items-center gap-2 rounded-ds-card border border-ds-danger/40 bg-ds-danger/10 px-4 text-sm font-semibold text-ds-danger hover:bg-ds-danger/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent"
                    >
                        <FontAwesomeIcon icon={faPhoneSlash} />
                        Leave meeting
                    </button>
                </header>

                <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 overflow-y-auto scrollbar-none xl:grid-cols-[minmax(0,1fr)_320px] xl:overflow-hidden">
                    <div className="flex min-h-0 flex-col overflow-hidden rounded-ds-card border border-ds-border bg-ds-surface">
                        {mediaError ? (
                            <p role="alert" className="border-b border-ds-border bg-ds-raised px-4 py-3 text-sm text-ds-danger">
                                {mediaError}
                            </p>
                        ) : null}
                        {media.isLoading ? (
                            <p role="status" className="border-b border-ds-border bg-ds-raised px-4 py-3 text-sm text-ds-muted">
                                Requesting camera and microphone access…
                            </p>
                        ) : null}
                        <div className="grid min-h-0 flex-1 gap-3 p-3 sm:grid-cols-2">
                            <div className="relative min-h-56 overflow-hidden rounded-ds-card border border-ds-border bg-[#050a16] sm:col-span-2">
                                <video
                                    ref={videoRef}
                                    data-testid="local-video"
                                    aria-label="Local video preview"
                                    autoPlay
                                    muted
                                    playsInline
                                    className={`h-full min-h-56 w-full object-cover ${showVideo ? "" : "invisible"}`}
                                />
                                {!showVideo ? (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-sm text-ds-muted">
                                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ds-border bg-ds-raised text-xl text-vasto-cyan">
                                            {media.isLoading ? <FontAwesomeIcon icon={faCamera} /> : <FontAwesomeIcon icon={faVideoSlash} />}
                                        </span>
                                        <span>{media.isLoading ? "Connecting to your camera…" : "Camera preview unavailable"}</span>
                                    </div>
                                ) : null}
                                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">You</span>
                                <button
                                    type="button"
                                    onClick={togglePreview}
                                    className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                                    aria-label={previewPaused ? "Play video preview" : "Pause video preview"}
                                >
                                    <FontAwesomeIcon icon={previewPaused ? faPlay : faPause} />
                                </button>
                            </div>
                            {MOCK_PARTICIPANTS.slice(1).map((participant) => (
                                <div key={participant.id} className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-ds-card border border-ds-border bg-ds-raised p-4">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-vasto-cyan/40 bg-vasto-blue/15 text-sm font-bold text-vasto-cyan">
                                        {participant.name.split(" ").map((part) => part[0]).join("")}
                                    </span>
                                    <span className="text-sm font-semibold">{participant.name}</span>
                                    <span className="text-xs text-ds-muted">Mock participant</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-ds-border bg-ds-raised p-3">
                            <button
                                type="button"
                                onClick={media.toggleMicrophone}
                                aria-label={media.isMicrophoneEnabled ? "Mute microphone" : "Unmute microphone"}
                                className={`inline-flex h-11 items-center gap-2 rounded-ds-card border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent ${media.isMicrophoneEnabled ? "border-ds-border bg-ds-surface text-ds-primary" : "border-ds-danger/40 bg-ds-danger/10 text-ds-danger"}`}
                            >
                                <FontAwesomeIcon icon={media.isMicrophoneEnabled ? faMicrophone : faMicrophoneSlash} />
                                {media.isMicrophoneEnabled ? "Mute" : "Unmute"}
                            </button>
                            <button
                                type="button"
                                onClick={media.toggleCamera}
                                aria-label={media.isCameraEnabled ? "Turn camera off" : "Turn camera on"}
                                className={`inline-flex h-11 items-center gap-2 rounded-ds-card border px-4 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent ${media.isCameraEnabled ? "border-ds-border bg-ds-surface text-ds-primary" : "border-ds-danger/40 bg-ds-danger/10 text-ds-danger"}`}
                            >
                                <FontAwesomeIcon icon={media.isCameraEnabled ? faVideo : faVideoSlash} />
                                {media.isCameraEnabled ? "Camera off" : "Camera on"}
                            </button>
                            <button
                                type="button"
                                onClick={() => void media.toggleScreenShare()}
                                aria-label={media.isScreenSharing ? "Stop screen sharing" : "Share screen"}
                                className="inline-flex h-11 items-center gap-2 rounded-ds-card border border-ds-border bg-ds-surface px-4 text-sm font-semibold text-ds-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent"
                                disabled={media.isScreenShareLoading}
                            >
                                <FontAwesomeIcon icon={faDesktop} />
                                {media.isScreenShareLoading ? "Starting share…" : media.isScreenSharing ? "Stop share" : "Share screen"}
                            </button>
                        </div>
                    </div>

                    <aside className="flex min-h-0 flex-col gap-4 overflow-hidden">
                        <section className="shrink-0 rounded-ds-card border border-ds-border bg-ds-surface p-4">
                            <h2 className="mb-3 flex items-center gap-2 font-heading text-sm font-bold">
                                <FontAwesomeIcon icon={faUserGroup} className="text-vasto-cyan" />
                                Participants · {MOCK_PARTICIPANTS.length}
                            </h2>
                            <ul className="space-y-2">
                                {MOCK_PARTICIPANTS.map((participant) => (
                                    <li key={participant.id} className="flex items-center gap-3 rounded-ds-card bg-ds-raised px-3 py-2 text-sm">
                                        <span className="h-2 w-2 rounded-full bg-ds-success" />
                                        <span className="flex-1">{participant.name}</span>
                                        <span className="text-xs text-ds-muted">{participant.role}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section className="flex min-h-0 flex-1 flex-col rounded-ds-card border border-ds-border bg-ds-surface p-4">
                            <h2 className="mb-3 font-heading text-sm font-bold">Meeting chat</h2>
                            <div aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto">
                                {chatMessages.length === 0 ? (
                                    <p className="text-sm text-ds-muted">No messages yet. Send a message to everyone in this local meeting.</p>
                                ) : chatMessages.map((message) => (
                                    <div key={message.id} className="rounded-ds-card bg-ds-raised p-3">
                                        <div className="mb-1 flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold text-vasto-cyan">You</span>
                                            <time className="text-[11px] text-ds-muted">{message.sentAt}</time>
                                        </div>
                                        <p className="break-words text-sm">{message.text}</p>
                                    </div>
                                ))}
                            </div>
                            <form onSubmit={sendChatMessage} className="mt-4 flex gap-2">
                                <label className="sr-only" htmlFor="meeting-chat-input">Meeting chat message</label>
                                <input
                                    id="meeting-chat-input"
                                    value={chatDraft}
                                    onChange={(event) => setChatDraft(event.target.value)}
                                    placeholder="Message everyone…"
                                    className="h-10 min-w-0 flex-1 rounded-ds-card border border-ds-border bg-[#060e20] px-3 text-sm text-ds-primary outline-none placeholder:text-ds-muted focus:border-ds-accent"
                                />
                                <button
                                    type="submit"
                                    disabled={!chatDraft.trim()}
                                    aria-label="Send chat message"
                                    className="flex h-10 w-10 items-center justify-center rounded-ds-card bg-vasto-blue text-white disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent"
                                >
                                    <FontAwesomeIcon icon={faPaperPlane} />
                                </button>
                            </form>
                        </section>
                    </aside>
                </div>
                {inviteTarget ? (
                    <MeetingInviteDialog
                        meeting={inviteTarget}
                        onClose={() => setInviteTarget(null)}
                    />
                ) : null}
            </section>
        );
    }

    return (
        <section className="h-full min-h-0 overflow-y-auto">
            {endedNotice ? (
                <div role="status" className="mb-4 flex items-center justify-between rounded-ds-card border border-ds-border bg-ds-raised px-4 py-3 text-sm text-ds-muted">
                    <span>Meeting ended. Your camera and microphone have been stopped.</span>
                    <button type="button" aria-label="Dismiss meeting ended notice" onClick={() => setEndedNotice(false)} className="ml-3 text-ds-muted hover:text-ds-primary">
                        <FontAwesomeIcon icon={faArrowLeft} />
                    </button>
                </div>
            ) : null}
            <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <button
                    type="button"
                    onClick={() => {
                        setSetupMode("create");
                        setFormError(null);
                    }}
                    className="flex min-h-36 items-center rounded-ds-card border border-vasto-blue/60 bg-vasto-blue p-5 text-left shadow-[0_12px_40px_rgba(8,123,255,0.18)] transition-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    <span className="mr-4 flex h-12 w-12 items-center justify-center rounded-ds-card bg-white/15"><FontAwesomeIcon icon={faCamera} className="text-xl" /></span>
                    <span className="flex-1"><span className="block font-heading text-lg font-bold">Start a meeting</span><span className="mt-1 block text-sm text-white/75">Create an instant team room</span></span>
                    <span aria-hidden="true">→</span>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setSetupMode("join");
                        setFormError(null);
                    }}
                    className="flex min-h-36 items-center rounded-ds-card border border-ds-border bg-ds-raised p-5 text-left transition-colors hover:bg-surface-tertiary active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent"
                >
                    <span className="mr-4 flex h-12 w-12 items-center justify-center rounded-ds-card border border-ds-border bg-ds-surface text-vasto-cyan"><FontAwesomeIcon icon={faLink} className="text-xl" /></span>
                    <span className="flex-1"><span className="block font-heading text-lg font-bold">Join a meeting</span><span className="mt-1 block text-sm text-ds-muted">Enter an invitation code</span></span>
                    <span aria-hidden="true" className="text-ds-muted">→</span>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setSetupMode("schedule");
                        setFormError(null);
                    }}
                    className="flex min-h-36 items-center rounded-ds-card border border-ds-border bg-ds-surface p-5 text-left transition-colors hover:bg-ds-raised focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent"
                >
                    <span className="mr-4 flex h-12 w-12 items-center justify-center rounded-ds-card border border-ds-border bg-ds-raised text-vasto-cyan"><FontAwesomeIcon icon={faCalendarPlus} className="text-xl" /></span>
                    <span className="flex-1"><span className="block font-heading text-lg font-bold">Schedule a meeting</span><span className="mt-1 block text-sm text-ds-muted">Choose a date and invite your team</span></span>
                    <span aria-hidden="true" className="text-ds-muted">→</span>
                </button>
            </div>

            {scheduleState.error ? (
                <p role="alert" className="mb-4 rounded-ds-card border border-ds-danger/30 bg-ds-danger/10 px-4 py-3 text-sm text-ds-danger">
                    Scheduled meetings: {scheduleState.error}
                </p>
            ) : null}

            {setupMode ? (
                <form onSubmit={submitMeetingSetup} className="mb-4 rounded-ds-card border border-ds-border bg-ds-surface p-4">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <h2 className="font-heading text-base font-bold">
                                {setupMode === "create" ? "Create a meeting" : setupMode === "schedule" ? "Schedule a meeting" : "Join a meeting"}
                            </h2>
                            <p className="mt-1 text-sm text-ds-muted">Meetings are managed locally in this browser.</p>
                        </div>
                        <button type="button" onClick={() => setSetupMode(null)} aria-label="Cancel meeting setup" className="text-sm text-ds-muted hover:text-ds-primary">Cancel</button>
                    </div>
                    {setupMode === "create" || setupMode === "schedule" ? (
                        <>
                            <label htmlFor="meeting-title" className="mb-2 block text-sm font-semibold">Meeting title</label>
                            <input
                                id="meeting-title"
                                value={meetingTitle}
                                onChange={(event) => setMeetingTitle(event.target.value)}
                                maxLength={80}
                                className="h-11 w-full rounded-ds-card border border-ds-border bg-[#060e20] px-3 text-sm text-ds-primary outline-none focus:border-ds-accent sm:max-w-lg"
                            />
                            {setupMode === "schedule" ? (
                                <>
                                    <label htmlFor="meeting-scheduled-at" className="mb-2 mt-4 block text-sm font-semibold">Date and time</label>
                                    <input
                                        id="meeting-scheduled-at"
                                        type="datetime-local"
                                        value={scheduledDateTime}
                                        onChange={(event) => setScheduledDateTime(event.target.value)}
                                        required
                                        className="h-11 w-full rounded-ds-card border border-ds-border bg-[#060e20] px-3 text-sm text-ds-primary outline-none focus:border-ds-accent sm:max-w-lg"
                                    />
                                </>
                            ) : null}
                        </>
                    ) : (
                        <>
                            <label htmlFor="meeting-code" className="mb-2 block text-sm font-semibold">Meeting code</label>
                            <input
                                id="meeting-code"
                                value={meetingCode}
                                onChange={(event) => setMeetingCode(event.target.value)}
                                placeholder="VASTO-4821"
                                maxLength={32}
                                className="h-11 w-full rounded-ds-card border border-ds-border bg-[#060e20] px-3 text-sm text-ds-primary outline-none placeholder:text-ds-muted focus:border-ds-accent sm:max-w-lg"
                            />
                        </>
                    )}
                    {formError ? <p role="alert" className="mt-2 text-sm text-ds-danger">{formError}</p> : null}
                    <div className="mt-4 flex justify-end">
                        <button type="submit" className="h-10 rounded-ds-card border border-vasto-blue/50 bg-vasto-blue px-5 text-sm font-semibold text-white hover:bg-vasto-electric focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent">
                            {setupMode === "create" ? "Start meeting" : setupMode === "schedule" ? "Schedule meeting" : "Join meeting"}
                        </button>
                    </div>
                </form>
            ) : null}

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
                <MeetingStats
                    meetings={scheduledMeetings}
                    onJoinMeeting={(meeting) => startMeeting(meeting.title, meeting.code)}
                    onInviteMeeting={(meeting) => setInviteTarget({ title: meeting.title, code: meeting.code })}
                    onCancelMeeting={cancelScheduledMeeting}
                />
                <DeviceTest />
            </div>
            {inviteTarget ? (
                <MeetingInviteDialog meeting={inviteTarget} onClose={() => setInviteTarget(null)} />
            ) : null}
        </section>
    );
}

function MeetingInviteDialog({
    meeting,
    onClose,
}: {
    meeting: Pick<ScheduledMeeting, "title" | "code">;
    onClose: () => void;
}): React.JSX.Element {
    const [email, setEmail] = useState("");
    const [feedback, setFeedback] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const inviteUrl = createMeetingInviteUrl(window.location.origin, meeting.code);
    const normalizedEmail = email.trim();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

    async function copyInviteLink(): Promise<void> {
        try {
            if (window.navigator.clipboard?.writeText) {
                await window.navigator.clipboard.writeText(inviteUrl);
            } else {
                const temporaryInput = document.createElement("textarea");
                temporaryInput.value = inviteUrl;
                temporaryInput.setAttribute("readonly", "");
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";
                document.body.append(temporaryInput);
                temporaryInput.select();
                const copied = typeof document.execCommand === "function" && document.execCommand("copy");
                temporaryInput.remove();
                if (!copied) {
                    throw new Error("Clipboard access is unavailable. Select the invite link to copy it.");
                }
            }
            setError(null);
            setFeedback("Invite link copied.");
        } catch (copyError) {
            setFeedback(null);
            setError(copyError instanceof Error ? copyError.message : "Could not copy the invite link.");
        }
    }

    async function shareInvite(): Promise<void> {
        if (typeof window.navigator.share !== "function") {
            await copyInviteLink();
            return;
        }
        try {
            await window.navigator.share({
                title: `Invitation: ${meeting.title}`,
                text: `Join ${meeting.title}`,
                url: inviteUrl,
            });
            setError(null);
            setFeedback("Invite shared.");
        } catch (shareError) {
            if (shareError instanceof DOMException && shareError.name === "AbortError") {
                return;
            }
            setFeedback(null);
            setError(shareError instanceof Error ? shareError.message : "Could not share the invite.");
        }
    }

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
            <section role="dialog" aria-modal="true" aria-labelledby="meeting-invite-title" className="max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-ds-card border border-ds-border bg-ds-surface p-5 shadow-[0_16px_60px_rgba(0,0,0,0.55)]">
                <header className="mb-4 flex items-start justify-between gap-4">
                    <div>
                        <h2 id="meeting-invite-title" className="font-heading text-lg font-bold">Invite to {meeting.title}</h2>
                        <p className="mt-1 text-sm text-ds-muted">Share this link or open an email draft to send it.</p>
                    </div>
                    <button type="button" onClick={onClose} aria-label="Close invite dialog" className="flex h-9 w-9 items-center justify-center rounded-ds-card text-ds-muted hover:bg-ds-raised hover:text-ds-primary">
                        <FontAwesomeIcon icon={faXmark} />
                    </button>
                </header>

                <label htmlFor="meeting-invite-link" className="mb-2 block text-sm font-semibold">Invite link</label>
                <input
                    id="meeting-invite-link"
                    readOnly
                    value={inviteUrl}
                    onFocus={(event) => event.currentTarget.select()}
                    className="h-11 w-full rounded-ds-card border border-ds-border bg-[#060e20] px-3 text-sm text-ds-primary outline-none focus:border-ds-accent"
                />
                <p className="mt-2 text-xs text-ds-muted">Meeting code: {meeting.code}. Opening the link takes guests to the join form.</p>

                <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={() => void copyInviteLink()} className="h-10 rounded-ds-card border border-ds-border bg-ds-raised px-4 text-sm font-semibold text-ds-primary hover:bg-surface-tertiary">
                        Copy invite link
                    </button>
                    <button type="button" onClick={() => void shareInvite()} className="h-10 rounded-ds-card border border-vasto-blue/50 bg-vasto-blue px-4 text-sm font-semibold text-white hover:bg-vasto-electric">
                        Share invite
                    </button>
                </div>

                <div className="my-5 border-t border-ds-border" />
                <label htmlFor="meeting-invite-email" className="mb-2 block text-sm font-semibold">Email address</label>
                <input
                    id="meeting-invite-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                        setEmail(event.target.value);
                        setError(null);
                        setFeedback(null);
                    }}
                    placeholder="name@example.com"
                    className="h-11 w-full rounded-ds-card border border-ds-border bg-[#060e20] px-3 text-sm text-ds-primary outline-none placeholder:text-ds-muted focus:border-ds-accent"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-ds-muted">Your email app opens with the invite; review and send it there.</p>
                    {emailIsValid ? (
                        <a
                            href={createMeetingEmailUrl(normalizedEmail, meeting.title, inviteUrl)}
                            onClick={() => setFeedback("Email draft opened. Send it from your email app.")}
                            className="inline-flex h-10 items-center rounded-ds-card border border-ds-border bg-ds-raised px-4 text-sm font-semibold text-ds-primary hover:bg-surface-tertiary"
                        >
                            Send email invite
                        </a>
                    ) : null}
                </div>
                {error ? <p role="alert" className="mt-3 text-sm text-ds-danger">{error}</p> : null}
                {feedback ? <p role="status" className="mt-3 text-sm text-ds-success">{feedback}</p> : null}
            </section>
        </div>
    );
}

export default MeetingsView;
