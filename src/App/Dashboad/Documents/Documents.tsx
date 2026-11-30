import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faFolder, faPlus, faBars} from "@fortawesome/free-solid-svg-icons";
import type {WorkspaceView} from "../sidebar/Sidebar.tsx";
import type {BottomSheetType} from "../DashboardViews.tsx";

const panel = "rounded-panel border border-glass-border bg-[#091225]/90";

type Props = {
    activeView: WorkspaceView;
    onOpenSheet: (type: BottomSheetType) => void;
};

function DocumentsView({ onOpenSheet }: Pick<Props, "onOpenSheet">) {
    const docs = ["Website brief", "Sprint notes", "Design guidelines", "Project proposal", "Meeting summary", "Research report", "Launch checklist","Website brief", "Sprint notes", "Design guidelines", "Project proposal", "Meeting summary", "Research report", "Launch checklist"];
    // TODO: Replace mock document rows with real workspace documents
    return (
        <section>
            <div className={`${panel} p-5`}>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading font-bold">My documents</h2>
                    <div className="flex gap-2">
                        <div className={"w-50 rounded-full border border-glass-border p-3"}>

                        </div>
                        <button type="button" onClick={() => onOpenSheet("uploadFiles")} className="p-3 hover:bg-glass-light font-bold transition-colors cursor-pointer rounded-full border border-glass-border text-lg"><FontAwesomeIcon icon={faPlus}/></button>
                    </div>
                </div>
                <div className="grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-12 items-center rounded-input border bg-surface-tertiary border-glass-border text-xs text-text-primary mb-2">
                    <span>Name</span><span>Category</span><span>Storage</span><span>Action</span>
                </div>
                <div className={"h-127 p-2 overflow-y-scroll scrollbar-thin scrollbar-thumb-cyan-300"}>
                    {docs.map((doc) => (
                        <div key={doc} className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] hover:bg-glass-light active:bg-surface-tertiary  focus:bg-glass transition-colors px-4 h-14 items-center text-sm mb-4`}>
                            <span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />{doc}</span>
                            <span className="text-text-muted">Team member</span>
                            <span className="text-text-muted">Recently</span>
                            <span className="h-auto w-12 flex justify-end items-end"><FontAwesomeIcon icon={faBars}/></span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default DocumentsView