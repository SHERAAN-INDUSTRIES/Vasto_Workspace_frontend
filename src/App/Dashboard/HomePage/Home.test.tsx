import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import HomeView from "./Home";
import RecentActivityItem, { type RecentActivity } from "./components/RecentActivityItem";
import { UserProfileCard } from "./components/UserProfileCard";
import type { WorkspaceView } from "../sidebar/Sidebar";

afterEach(() => {
    cleanup();
    vi.useRealTimers();
});

const onNavigate = vi.fn<(view: WorkspaceView) => void>();
const onOpenSheet = vi.fn();

describe("HomeView", () => {
    it("personalizes the greeting by name and time of day", () => {
        vi.useFakeTimers();
        const greetings = [
            { hour: 11, text: "Good morning, Amina 👋" },
            { hour: 12, text: "Good afternoon, Amina 👋" },
            { hour: 17, text: "Good afternoon, Amina 👋" },
            { hour: 18, text: "Good evening, Amina 👋" },
        ];

        for (const { hour, text } of greetings) {
            vi.setSystemTime(new Date(2026, 0, 1, hour));
            render(<UserProfileCard profile={{ fullName: "Amina Yusuf" }} />);
            expect(screen.getByRole("heading", { name: text })).toBeTruthy();
            cleanup();
        }
    });

    it("shows initials when the profile image fails to load", () => {
        render(<UserProfileCard profile={{ fullName: "Maya Chen", profileImg: "/avatar.png" }} />);

        fireEvent.error(screen.getByRole("img", { name: "Maya Chen's profile" }));

        expect(screen.getByRole("img", { name: "Maya Chen avatar" }).textContent).toBe("MC");
    });

    it("renders a clear empty state when no activity source is available", () => {
        render(<HomeView onNavigate={onNavigate} onOpenSheet={onOpenSheet} />);

        expect(screen.getByText(/no recent activity yet/i)).toBeTruthy();
        expect(screen.getByText("Profile not connected")).toBeTruthy();
    });

    it("shows loading and error states and wires the retry action", () => {
        const onRetryActivity = vi.fn();
        const sharedProps = { onNavigate, onOpenSheet };

        render(<HomeView {...sharedProps} activityFeed={{ status: "loading" }} />);
        expect(screen.getByRole("status", { name: "Loading recent activity" })).toBeTruthy();
        cleanup();

        render(
            <HomeView
                {...sharedProps}
                activityFeed={{ status: "error", message: "Activity is unavailable." }}
                onRetryActivity={onRetryActivity}
            />,
        );
        expect(screen.getByRole("alert").textContent).toContain("Activity is unavailable.");
        fireEvent.click(screen.getByRole("button", { name: "Retry loading recent activity" }));
        expect(onRetryActivity).toHaveBeenCalledOnce();
    });

    it("shows recent activity details and navigates to its supported workspace", () => {
        const activity: RecentActivity = {
            id: "activity-1",
            type: "update",
            description: "Updated project Alpha",
            occurredAt: new Date(Date.now() - 2 * 60_000).toISOString(),
            actor: { id: "teammate-1", name: "Jordan Lee", profileImg: null },
            destination: "Projects",
        };

        render(
            <RecentActivityItem
                activity={activity}
                currentUserId="current-user"
                onNavigate={onNavigate}
            />,
        );

        expect(screen.getByText("Updated project Alpha")).toBeTruthy();
        expect(screen.getByText("Jordan Lee")).toBeTruthy();
        expect(screen.getByText("2 minutes ago")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Open activity: Updated project Alpha" }));
        expect(onNavigate).toHaveBeenCalledWith("Projects");
    });

    it("keeps the existing quick actions connected to navigation and sheets", () => {
        render(<HomeView onNavigate={onNavigate} onOpenSheet={onOpenSheet} />);

        fireEvent.click(screen.getByRole("button", { name: "Ask AI" }));
        expect(onNavigate).toHaveBeenCalledWith("Spack");
        fireEvent.click(screen.getByRole("button", { name: "Open video meetings" }));
        expect(onNavigate).toHaveBeenCalledWith("Video Meetings");
        fireEvent.click(screen.getByRole("button", { name: "Create project" }));
        expect(onOpenSheet).toHaveBeenCalledWith("createProject");
        fireEvent.click(screen.getByRole("button", { name: "Upload files" }));
        expect(onOpenSheet).toHaveBeenCalledWith("uploadFiles");
    });
});
