import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MeetingsView from "./VideoMeeting";
import { SCHEDULED_MEETINGS_KEY, type ScheduledMeeting } from "./meetingStorage";

type MockTrack = {
    kind: "audio" | "video";
    enabled: boolean;
    stop: ReturnType<typeof vi.fn>;
    addEventListener: ReturnType<typeof vi.fn>;
};

function createStream() {
    const audioTrack: MockTrack = {
        kind: "audio",
        enabled: true,
        stop: vi.fn(),
        addEventListener: vi.fn(),
    };
    const videoTrack: MockTrack = {
        kind: "video",
        enabled: true,
        stop: vi.fn(),
        addEventListener: vi.fn(),
    };
    const tracks = [audioTrack, videoTrack];
    const stream = {
        getTracks: vi.fn(() => tracks),
        getAudioTracks: vi.fn(() => [audioTrack]),
        getVideoTracks: vi.fn(() => [videoTrack]),
    };
    return { stream: stream as unknown as MediaStream, audioTrack, videoTrack };
}

describe("MeetingsView", () => {
    let windowNavigatorDescriptor: PropertyDescriptor | undefined;
    let getUserMedia: ReturnType<typeof vi.fn>;
    let getDisplayMedia: ReturnType<typeof vi.fn>;
    let localMedia: ReturnType<typeof createStream>;
    let sharedMedia: ReturnType<typeof createStream>;

    beforeEach(() => {
        localMedia = createStream();
        sharedMedia = createStream();
        getUserMedia = vi.fn().mockResolvedValue(localMedia.stream);
        getDisplayMedia = vi.fn().mockResolvedValue(sharedMedia.stream);
        windowNavigatorDescriptor = Object.getOwnPropertyDescriptor(window, "navigator");
        const testNavigator = Object.create(window.navigator) as Navigator;
        Object.defineProperties(testNavigator, {
            mediaDevices: { configurable: true, value: { getUserMedia, getDisplayMedia } },
        });
        Object.defineProperty(window, "navigator", { configurable: true, value: testNavigator });
        vi.stubGlobal("navigator", testNavigator);
        window.localStorage.clear();
        window.history.replaceState({}, "", "/workspace");
        vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
        vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
    });

    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
        if (windowNavigatorDescriptor) {
            Object.defineProperty(window, "navigator", windowNavigatorDescriptor);
        } else {
            Reflect.deleteProperty(window, "navigator");
        }
        window.localStorage.clear();
        window.history.replaceState({}, "", "/workspace");
    });

    it("renders meeting entry points without requesting devices", () => {
        render(<MeetingsView />);

        expect(screen.getByRole("button", { name: /start a meeting/i })).toBeTruthy();
        expect(screen.getByRole("button", { name: /join a meeting/i })).toBeTruthy();
        expect(getUserMedia).not.toHaveBeenCalled();
    });

    it("starts a meeting, renders local video, and toggles microphone and camera tracks", async () => {
        const user = userEvent.setup();
        const { audioTrack, videoTrack } = createStream();
        getUserMedia.mockResolvedValue({
            getTracks: () => [audioTrack, videoTrack],
            getAudioTracks: () => [audioTrack],
            getVideoTracks: () => [videoTrack],
        } as unknown as MediaStream);

        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /start a meeting/i }));
        await user.clear(screen.getByLabelText(/meeting title/i));
        await user.type(screen.getByLabelText(/meeting title/i), "Design sync");
        await user.click(screen.getByRole("button", { name: /^start meeting$/i }));

        expect(await screen.findByTestId("local-video")).toBeTruthy();
        expect(getUserMedia).toHaveBeenCalledWith({ audio: true, video: true });

        await user.click(screen.getByRole("button", { name: /mute microphone/i }));
        expect(audioTrack.enabled).toBe(false);
        await user.click(screen.getByRole("button", { name: /turn camera off/i }));
        expect(videoTrack.enabled).toBe(false);
        expect(screen.getByRole("heading", { name: "Design sync" })).toBeTruthy();
    });

    it("joins by code and returns to the launcher when leaving", async () => {
        const user = userEvent.setup();
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /join a meeting/i }));
        await user.type(screen.getByLabelText(/meeting code/i), "VASTO-4821");
        await user.click(screen.getByRole("button", { name: /^join meeting$/i }));

        expect(await screen.findByTestId("local-video")).toBeTruthy();
        expect(screen.getAllByText(/VASTO-4821/i).length).toBeGreaterThan(0);
        await user.click(screen.getByRole("button", { name: /leave meeting/i }));
        expect(await screen.findByText(/meeting ended/i)).toBeTruthy();
        expect(screen.getByRole("button", { name: /start a meeting/i })).toBeTruthy();
        expect(localMedia.audioTrack.stop).toHaveBeenCalledOnce();
        expect(localMedia.videoTrack.stop).toHaveBeenCalledOnce();
    });

    it("reports camera permission errors without blocking the leave flow", async () => {
        const user = userEvent.setup();
        getUserMedia.mockRejectedValue(new DOMException("Permission denied", "NotAllowedError"));
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /start a meeting/i }));
        await user.click(screen.getByRole("button", { name: /^start meeting$/i }));

        expect((await screen.findByRole("alert")).textContent).toMatch(/camera and microphone access was denied/i);
        await user.click(screen.getByRole("button", { name: /leave meeting/i }));
        expect(await screen.findByText(/meeting ended/i)).toBeTruthy();
    });

    it("sends a local meeting chat message", async () => {
        const user = userEvent.setup();
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /start a meeting/i }));
        await user.click(screen.getByRole("button", { name: /^start meeting$/i }));
        await screen.findByTestId("local-video");
        await user.type(screen.getByLabelText(/meeting chat message/i), "Hello team");
        await user.click(screen.getByRole("button", { name: /send chat message/i }));

        expect(screen.getByText("Hello team")).toBeTruthy();
    });

    it("starts and stops screen sharing using the browser display stream", async () => {
        const user = userEvent.setup();
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /start a meeting/i }));
        await user.click(screen.getByRole("button", { name: /^start meeting$/i }));
        await screen.findByTestId("local-video");
        await user.click(screen.getByRole("button", { name: /share screen/i }));

        expect(getDisplayMedia).toHaveBeenCalledWith({ video: true });
        await user.click(await screen.findByRole("button", { name: /stop screen sharing/i }));
        expect(screen.getByRole("button", { name: /share screen/i })).toBeTruthy();
        expect(sharedMedia.videoTrack.stop).toHaveBeenCalledOnce();
    });

    it("reports screen-share permission denial", async () => {
        const user = userEvent.setup();
        getDisplayMedia.mockRejectedValue(new DOMException("Permission denied", "NotAllowedError"));
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /start a meeting/i }));
        await user.click(screen.getByRole("button", { name: /^start meeting$/i }));
        await screen.findByTestId("local-video");
        await user.click(screen.getByRole("button", { name: /share screen/i }));

        expect((await screen.findByRole("alert")).textContent).toMatch(/screen sharing permission was denied/i);
    });

    it("schedules a future meeting and persists it locally", async () => {
        const user = userEvent.setup();
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /schedule a meeting/i }));
        await user.clear(screen.getByLabelText(/meeting title/i));
        await user.type(screen.getByLabelText(/meeting title/i), "Planning session");
        fireEvent.change(screen.getByLabelText(/date and time/i), {
            target: { value: toLocalDateTimeInput(new Date(Date.now() + 86_400_000)) },
        });
        await user.click(screen.getByRole("button", { name: /^schedule meeting$/i }));

        expect(await screen.findByText("Planning session")).toBeTruthy();
        const scheduled = JSON.parse(window.localStorage.getItem(SCHEDULED_MEETINGS_KEY) ?? "[]") as ScheduledMeeting[];
        expect(scheduled).toHaveLength(1);
        expect(scheduled[0].title).toBe("Planning session");
        expect(screen.getByRole("dialog", { name: /invite to planning session/i })).toBeTruthy();
    });

    it("rejects a scheduled date in the past", async () => {
        const user = userEvent.setup();
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /schedule a meeting/i }));
        fireEvent.change(screen.getByLabelText(/date and time/i), {
            target: { value: toLocalDateTimeInput(new Date(Date.now() - 86_400_000)) },
        });
        await user.click(screen.getByRole("button", { name: /^schedule meeting$/i }));

        expect(await screen.findByRole("alert")).toBeTruthy();
        expect(window.localStorage.getItem(SCHEDULED_MEETINGS_KEY)).toBeNull();
    });

    it("copies and creates an email invite link that opens a join-ready workspace", async () => {
        const user = userEvent.setup();
        const share = vi.fn().mockResolvedValue(undefined);
        Object.defineProperty(window.navigator, "share", { configurable: true, value: share });
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /schedule a meeting/i }));
        fireEvent.change(screen.getByLabelText(/date and time/i), {
            target: { value: toLocalDateTimeInput(new Date(Date.now() + 86_400_000)) },
        });
        await user.click(screen.getByRole("button", { name: /^schedule meeting$/i }));
        await user.type(screen.getByLabelText(/email address/i), "colleague@example.com");

        const inviteLinkInput = screen.getByLabelText(/invite link/i) as HTMLInputElement;
        const inviteUrl = new URL(inviteLinkInput.value);
        expect(inviteUrl.pathname).toBe("/workspace");
        expect(inviteUrl.searchParams.get("meeting")).toMatch(/^VASTO-/);
        expect(screen.getByRole("button", { name: /copy invite link/i })).toBeTruthy();
        await user.click(screen.getByRole("button", { name: /share invite/i }));
        expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: inviteLinkInput.value }));
        expect(screen.getByRole("link", { name: /send email invite/i }).getAttribute("href")).toContain("mailto:colleague@example.com");

        window.history.replaceState({}, "", inviteUrl.pathname + inviteUrl.search);
        cleanup();
        render(<MeetingsView />);
        expect(screen.getByLabelText(/meeting code/i)).toHaveProperty("value", inviteUrl.searchParams.get("meeting"));
        await user.click(screen.getByRole("button", { name: /^Join meeting$/i }));
        expect(await screen.findByTestId("local-video")).toBeTruthy();
        expect(screen.getByTestId("meeting-room").className).toContain("h-full");
    });

    it("cancels a scheduled meeting and removes it from local storage", async () => {
        const user = userEvent.setup();
        render(<MeetingsView />);

        await user.click(screen.getByRole("button", { name: /schedule a meeting/i }));
        await user.clear(screen.getByLabelText(/meeting title/i));
        await user.type(screen.getByLabelText(/meeting title/i), "Cancel this meeting");
        fireEvent.change(screen.getByLabelText(/date and time/i), {
            target: { value: toLocalDateTimeInput(new Date(Date.now() + 86_400_000)) },
        });
        await user.click(screen.getByRole("button", { name: /^schedule meeting$/i }));
        await user.click(screen.getByRole("button", { name: /close invite dialog/i }));
        await user.click(screen.getByRole("button", { name: "Cancel Cancel this meeting" }));

        expect(screen.getByText(/no meetings scheduled yet/i)).toBeTruthy();
        expect(JSON.parse(window.localStorage.getItem(SCHEDULED_MEETINGS_KEY) ?? "[]")).toHaveLength(0);
    });
});

function toLocalDateTimeInput(date: Date): string {
    const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
    return localDate.toISOString().slice(0, 16);
}
