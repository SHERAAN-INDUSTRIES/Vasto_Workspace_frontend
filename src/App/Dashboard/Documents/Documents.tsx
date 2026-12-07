import React, {useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faFolder, faPlus, faBars, faGridHorizontal, faGridVertical, faFilter} from "@fortawesome/free-solid-svg-icons";
import type {WorkspaceView} from "../sidebar/Sidebar.tsx";
import type {BottomSheetType} from "../DashboardViews.tsx";

const panel = "rounded-panel border border-glass-border bg-[#091225]/90";

type Props = {
    activeView: WorkspaceView;
    onOpenSheet: (type: BottomSheetType) => void;
};

function DocumentsView({ onOpenSheet }: Pick<Props, "onOpenSheet">):React.JSX.Element {
    const [align, setAlign] = useState<string>("horizontal");

    // TODO: Replace mock document rows with real workspace documents
    return (
        <section>
            <div className={`${panel} p-5`}>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading font-bold">My documents</h2>
                    <div className="flex gap-2">
                        <div className={"w-40 rounded-full border border-glass-border p-1 flex flex-row justify-around items-center"}>
                            <button onClick={():void=>{setAlign(():string=>"vertical")}} className={"rounded-full border border-glass-border cursor-pointer hover:bg-glass-light transition-colors p-1.5"}><FontAwesomeIcon icon={faGridVertical}/></button>
                            <button onClick={():void=>{setAlign(():string=>"horizontal")}} className={"rounded-full border border-glass-border cursor-pointer hover:bg-glass-light transition-colors p-1.5"}><FontAwesomeIcon icon={faGridHorizontal}/></button>
                            <button className={"rounded-full border border-glass-border cursor-pointer hover:bg-glass-light transition-colors p-1.5"}><FontAwesomeIcon icon={faFilter}/></button>
                        </div>
                        <button type="button" onClick={() => onOpenSheet("uploadFiles")} className="p-3 hover:bg-glass-light font-bold transition-colors cursor-pointer rounded-full border border-glass-border text-lg"><FontAwesomeIcon icon={faPlus}/></button>
                    </div>
                </div>
                { align === "horizontal" &&
                <>
                    <div className="grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-12 items-center rounded-input border bg-surface-tertiary border-glass-border text-xs text-text-primary mb-2">
                        <span>Name</span><span>Category</span><span>Storage</span><span>Action</span>
                    </div>
                    <div className={"h-127 p-2 overflow-y-scroll scrollbar-thin scrollbar-thumb-cyan-300"}>
                        <div className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-14 items-center text-sm mb-4`}><span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />Website brief</span><span className="text-text-muted">Team member</span><span className="text-text-muted">Recently</span><span className="w-12 flex justify-end"><FontAwesomeIcon icon={faBars}/></span></div>
                        <div className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-14 items-center text-sm mb-4`}><span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />Sprint notes</span><span className="text-text-muted">Team member</span><span className="text-text-muted">Recently</span><span className="w-12 flex justify-end"><FontAwesomeIcon icon={faBars}/></span></div>
                        <div className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-14 items-center text-sm mb-4`}><span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />Design guidelines</span><span className="text-text-muted">Team member</span><span className="text-text-muted">Recently</span><span className="w-12 flex justify-end"><FontAwesomeIcon icon={faBars}/></span></div>
                        <div className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-14 items-center text-sm mb-4`}><span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />Project proposal</span><span className="text-text-muted">Team member</span><span className="text-text-muted">Recently</span><span className="w-12 flex justify-end"><FontAwesomeIcon icon={faBars}/></span></div>
                        <div className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-14 items-center text-sm mb-4`}><span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />Meeting summary</span><span className="text-text-muted">Team member</span><span className="text-text-muted">Recently</span><span className="w-12 flex justify-end"><FontAwesomeIcon icon={faBars}/></span></div>
                        <div className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-14 items-center text-sm mb-4`}><span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />Research report</span><span className="text-text-muted">Team member</span><span className="text-text-muted">Recently</span><span className="w-12 flex justify-end"><FontAwesomeIcon icon={faBars}/></span></div>
                        <div className={`${panel} grid grid-cols-[1.4fr_1fr_1fr_100px] px-4 h-14 items-center text-sm mb-4`}><span><FontAwesomeIcon icon={faFolder} className="mr-3 text-vasto-cyan" />Launch checklist</span><span className="text-text-muted">Team member</span><span className="text-text-muted">Recently</span><span className="w-12 flex justify-end"><FontAwesomeIcon icon={faBars}/></span></div>
                    </div>
                </>
                }
                { align === "vertical" &&
                    <div className={"h-140 p-2 overflow-y-scroll scrollbar-thin scrollbar-thumb-cyan-300"}>
                        <div className={"w-full h-auto grid grid-cols-3 gap-8"}>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Website brief</p><p className="text-3xl font-bold">Website brief</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Sprint notes</p><p className="text-3xl font-bold">Sprint notes</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Design guidelines</p><p className="text-3xl font-bold">Design guidelines</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Website brief</p><p className="text-3xl font-bold">Website brief</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Sprint notes</p><p className="text-3xl font-bold">Sprint notes</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Design guidelines</p><p className="text-3xl font-bold">Design guidelines</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Website brief</p><p className="text-3xl font-bold">Website brief</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Sprint notes</p><p className="text-3xl font-bold">Sprint notes</p></div>
                            <div className={`${panel} p-4 h-60 flex flex-col justify-between`}><p className="text-sm text-text-secondary">Design guidelines</p><p className="text-3xl font-bold">Design guidelines</p></div>
                        </div>
                    </div>
                }
            </div>
        </section>
    );
}

export default DocumentsView