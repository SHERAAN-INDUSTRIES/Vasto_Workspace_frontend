export const SCHEDULED_MEETINGS_KEY = "vasto-scheduled-meetings-v1";

export interface ScheduledMeeting {
    id: string;
    title: string;
    code: string;
    scheduledAt: string;
}

function isScheduledMeeting(value: unknown): value is ScheduledMeeting {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return false;
    }

    const meeting = value as Record<string, unknown>;
    return (
        typeof meeting.id === "string" &&
        meeting.id.length > 0 &&
        typeof meeting.title === "string" &&
        meeting.title.trim().length > 0 &&
        typeof meeting.code === "string" &&
        meeting.code.length > 0 &&
        typeof meeting.scheduledAt === "string" &&
        Number.isFinite(Date.parse(meeting.scheduledAt))
    );
}

export function loadScheduledMeetings(): ScheduledMeeting[] {
    const stored = window.localStorage.getItem(SCHEDULED_MEETINGS_KEY);
    if (stored === null) {
        return [];
    }

    let parsed: unknown;
    try {
        parsed = JSON.parse(stored);
    } catch (error) {
        throw new Error("Saved meetings are not valid JSON.", { cause: error });
    }
    if (!Array.isArray(parsed) || !parsed.every(isScheduledMeeting)) {
        throw new Error("Saved meetings do not match the expected format.");
    }

    return [...parsed].sort((first, second) => Date.parse(first.scheduledAt) - Date.parse(second.scheduledAt));
}

export function saveScheduledMeetings(meetings: ScheduledMeeting[]): void {
    if (!meetings.every(isScheduledMeeting)) {
        throw new Error("Cannot save an invalid scheduled meeting.");
    }
    window.localStorage.setItem(SCHEDULED_MEETINGS_KEY, JSON.stringify(meetings));
}

export function createMeetingInviteUrl(origin: string, code: string): string {
    const inviteUrl = new URL("/workspace", origin);
    inviteUrl.searchParams.set("meeting", code);
    return inviteUrl.toString();
}

export function createMeetingEmailUrl(email: string, title: string, inviteUrl: string): string {
    const details = new URLSearchParams({
        subject: `Invitation: ${title}`,
        body: `You are invited to ${title}.\n\nJoin the meeting: ${inviteUrl}`,
    });
    return `mailto:${email}?${details.toString()}`;
}
