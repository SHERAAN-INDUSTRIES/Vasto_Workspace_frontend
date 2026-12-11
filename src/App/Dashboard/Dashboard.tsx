import React, { useCallback, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faSearch } from "@fortawesome/free-solid-svg-icons";
import Sidebar, { type WorkspaceView } from "./sidebar/Sidebar";
import DashboardViews, { type BottomSheetType } from "./DashboardViews";
import BottomSheet from "./ui/BottomSheet";
import img from "../../assets/Earth.jpeg";
import CreateServerSheet from "./Groups/createServerSheet";
import InviteSheet from "./Groups/inviteSheet";
import CreateMeetingSheet from "./VideoMeeting/createMeetingSheet";
import JoinMeetingSheet from "./VideoMeeting/joinMeetingSheet";

function SheetPlaceholder({ title }: { title: string }): React.JSX.Element {
    return (
        <div className="p-2.5 h-140 w-100">
            <h2 className="font-heading text-lg font-bold">{title} — placeholder content</h2>
            <p className="mt-2 text-sm text-text-muted">
                Replace this with the {title.toLowerCase()} experience.
            </p>
        </div>
    );
}

// TODO: Developer to replace these placeholder elements with real bottom sheet content per trigger.
const bottomSheetContent: Partial<Record<BottomSheetType, React.ReactElement>> = {
    uploadFiles: <SheetPlaceholder title="Upload files" />,
    createMeeting: <CreateMeetingSheet />,
    joinMeeting: <JoinMeetingSheet />,
    inviteChatMembers: <InviteSheet />,
    createProject: <SheetPlaceholder title="Create project" />,
};

function Dashboard(): React.JSX.Element {
    const [activeView, setActiveView] = useState<WorkspaceView>(() =>
        new URLSearchParams(window.location.search).has("meeting") ? "Video Meetings" : "Home",
    );
    const [navigationOpen, setNavigationOpen] = useState(false);
    const [bottomSheetOpen, setBottomSheetOpen] = useState(false);
    const [activeSheetType, setActiveSheetType] = useState<BottomSheetType | null>(null);

    function navigate(view: WorkspaceView):void {
        setActiveView(view);
        setNavigationOpen(false);
    }

    const openBottomSheet = useCallback((type: BottomSheetType) => {
        setActiveSheetType(type);
        setBottomSheetOpen(true);
    }, []);

    const closeBottomSheet:()=>void = useCallback(():void => {
        setBottomSheetOpen(false);
        setActiveSheetType(null);
    }, []);

    return (
        <section className="h-dvh w-dvw bg-[#050a16] flex gap-2 p-2 overflow-hidden text-text-primary">
            <aside className="hidden md:block h-full w-55 shrink-0">
                <Sidebar activeView={activeView} onNavigate={navigate} />
            </aside>
            {navigationOpen && (
                <aside className="absolute inset-y-2 left-2 z-50 h-[calc(100%-16px)] w-55 md:hidden">
                    <Sidebar activeView={activeView} onNavigate={navigate} />
                </aside>
            )}

            <main className=" w-full h-full flex-1 flex flex-col gap-2 overflow-hidden">
                <header className="h-17 shrink-0 rounded-panel border border-glass-border bg-glass/70 px-4 flex items-center gap-4">
                    <button
                        type="button"
                        className="md:hidden h-10 w-10 rounded-input border border-glass-border"
                        aria-label="Open navigation"
                        onClick={() => setNavigationOpen((open) => !open)}
                    >
                        =
                    </button>
                    <label className="relative flex-1 max-w-130">
                        <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                            type="search"
                            placeholder="Search anything..."
                            className="h-11 w-full rounded-full border border-glass-border bg-[#0b1428] pl-11 pr-4 text-sm text-text-primary outline-none focus:border-vasto-blue"
                        />
                    </label>
                    <div className="ml-auto flex items-center gap-3">
                        <button type="button" className="h-10 w-10 rounded-full border border-glass-border text-text-secondary">
                            <FontAwesomeIcon icon={faBell} />
                        </button>
                        <img src={img} alt="Profile" className="h-10 w-10 rounded-full border border-glass-border object-cover" />
                    </div>
                </header>

                <div className="min-h-0 flex-1 overflow-hidden scrollbar-none">
                    <DashboardViews activeView={activeView} onOpenSheet={openBottomSheet} onNavigate={navigate} />
                </div>
                
            </main>
            <BottomSheet isOpen={bottomSheetOpen} onClose={closeBottomSheet} ariaLabel="Workspace action">
                {/* [CHAT-IMPL] The Groups sheet reports successful optimistic creation so it can close. */}
                {activeSheetType === "createChatServer"
                    ? <CreateServerSheet onCreated={closeBottomSheet} />
                    : activeSheetType
                        ? bottomSheetContent[activeSheetType]
                        : null}
            </BottomSheet>
        </section>
    );
}

export default Dashboard;