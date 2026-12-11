import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFolderPlus, faUser } from "@fortawesome/free-solid-svg-icons";

export type UserProfile = {
    fullName?: string | null;
    profileImg?: string | null;
};

function getWelcomeMessage(hour: number, firstName?: string): string {
    const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    return firstName ? `${greeting}, ${firstName} 👋` : `${greeting} 👋`;
}

function getInitials(name?: string | null): string {
    const words = name?.trim().split(/\s+/).filter(Boolean) ?? [];
    if (words.length === 0) return "V";
    return words.slice(0, 2).map((word) => word[0].toUpperCase()).join("");
}

export function UserProfileCard({
    profile,
    onCreateProject,
}: {
    profile?: UserProfile | null;
    onCreateProject?: () => void;
}): React.JSX.Element {
    const fullName = profile?.fullName?.trim() || "";
    const firstName = fullName.split(/\s+/)[0];
    const profileImg = profile?.profileImg?.trim() || "";
    const [failedImage, setFailedImage] = useState<string | null>(null);
    const [currentHour, setCurrentHour] = useState(0);

    useEffect(() => {
        const updateHour = (): void => setCurrentHour(new Date().getHours());
        updateHour();
        const interval = window.setInterval(updateHour, 60_000);
        return () => window.clearInterval(interval);
    }, []);

    return (
        <section className="relative overflow-hidden rounded-panel border border-glass-border bg-[#091225]/90 p-5 md:p-6" aria-labelledby="home-welcome-heading">
            <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-vasto-blue/10 blur-3xl" />
            <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-4">
                    {profileImg && failedImage !== profileImg ? (
                        <img
                            src={profileImg}
                            alt={fullName ? `${fullName}'s profile` : "Profile image"}
                            onError={() => setFailedImage(profileImg)}
                            className="h-16 w-16 shrink-0 rounded-full border border-vasto-cyan/40 object-cover"
                        />
                    ) : (
                        <div
                            role="img"
                            aria-label={fullName ? `${fullName} avatar` : "Profile avatar"}
                            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-vasto-cyan/40 bg-vasto-blue/15 text-lg font-bold text-vasto-cyan"
                        >
                            {fullName ? getInitials(fullName) : <FontAwesomeIcon icon={faUser} aria-hidden="true" />}
                        </div>
                    )}
                    <div className="min-w-0">
                        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-vasto-cyan">Your workspace</p>
                        <h1 id="home-welcome-heading" className="font-heading text-2xl font-bold md:text-3xl">
                            {getWelcomeMessage(currentHour, firstName)}
                        </h1>
                        <p className="mt-1 truncate text-base font-semibold text-text-primary">
                            {fullName || "Profile not connected"}
                        </p>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">
                            Here&apos;s what&apos;s happening in your workspace today.
                        </p>
                    </div>
                </div>
                {onCreateProject && (
                    <button
                        type="button"
                        aria-label="Create project"
                        onClick={onCreateProject}
                        className="h-11 shrink-0 self-start rounded-ds-card border border-vasto-blue/50 bg-vasto-blue px-4 text-sm font-semibold text-white transition-colors hover:bg-vasto-electric focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-accent sm:self-center"
                    >
                        <FontAwesomeIcon icon={faFolderPlus} className="mr-2" aria-hidden="true" />
                        Create project
                    </button>
                )}
            </div>
        </section>
    );
}
