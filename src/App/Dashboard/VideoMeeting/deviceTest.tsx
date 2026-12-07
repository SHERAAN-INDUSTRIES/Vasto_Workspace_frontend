import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMicrophone, faVolumeHigh, faCheck } from "@fortawesome/free-solid-svg-icons";
import Button from "../ui/Button";

function DeviceTest(): React.JSX.Element {
    const [microphoneState, setMicrophoneState] = useState<"idle" | "testing" | "done">("idle");
    const [speakersState, setSpeakersState] = useState<"idle" | "testing" | "done">("idle");

    function toggleDevice(setState: React.Dispatch<React.SetStateAction<"idle" | "testing" | "done">>, current: "idle" | "testing" | "done"): void {
        if (current === "idle") setState("testing");
        else if (current === "testing") setState("done");
        else setState("idle");
    }

    return (
        <section className="rounded-ds-card border border-ds-border bg-ds-surface p-4">
            <h2 className="mb-4 font-heading text-base font-bold">Device Test</h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                <div className="rounded-ds-card border border-ds-border bg-ds-raised p-4">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faMicrophone} /></span>
                        <div className="min-w-0 flex-1"><p className="text-sm font-semibold">Microphone</p><p className={`text-xs ${microphoneState === "done" ? "text-ds-success" : "text-ds-muted"}`}>{microphoneState === "done" ? "Sounds good" : microphoneState === "testing" ? "Testing…" : "Not tested"}</p></div>
                        {microphoneState === "done" ? <FontAwesomeIcon icon={faCheck} className="text-ds-success" /> : null}
                    </div>
                    <div className="mt-4 flex h-8 items-end gap-1">
                        <span className={`w-full rounded-full ${microphoneState === "idle" ? "h-1 bg-ds-border" : "h-2 bg-ds-success motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${microphoneState === "idle" ? "h-1 bg-ds-border" : "h-4 bg-ds-success motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${microphoneState === "idle" ? "h-1 bg-ds-border" : "h-6 bg-warning motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${microphoneState === "idle" ? "h-1 bg-ds-border" : "h-8 bg-warning motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${microphoneState === "idle" ? "h-1 bg-ds-border" : "h-5 bg-ds-danger motion-safe:animate-pulse"}`} />
                    </div>
                    <Button variant="secondary" className="mt-4 w-full" onClick={() => toggleDevice(setMicrophoneState, microphoneState)}>{microphoneState === "idle" ? "Test microphone" : microphoneState === "testing" ? "Finish test" : "Test again"}</Button>
                </div>
                <div className="rounded-ds-card border border-ds-border bg-ds-raised p-4">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-ds-card border border-ds-border text-vasto-cyan"><FontAwesomeIcon icon={faVolumeHigh} /></span>
                        <div className="min-w-0 flex-1"><p className="text-sm font-semibold">Speakers</p><p className={`text-xs ${speakersState === "done" ? "text-ds-success" : "text-ds-muted"}`}>{speakersState === "done" ? "Sounds good" : speakersState === "testing" ? "Testing…" : "Not tested"}</p></div>
                        {speakersState === "done" ? <FontAwesomeIcon icon={faCheck} className="text-ds-success" /> : null}
                    </div>
                    <div className="mt-4 flex h-8 items-end gap-1">
                        <span className={`w-full rounded-full ${speakersState === "idle" ? "h-1 bg-ds-border" : "h-3 bg-vasto-cyan motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${speakersState === "idle" ? "h-1 bg-ds-border" : "h-5 bg-vasto-cyan motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${speakersState === "idle" ? "h-1 bg-ds-border" : "h-8 bg-vasto-cyan motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${speakersState === "idle" ? "h-1 bg-ds-border" : "h-6 bg-vasto-cyan motion-safe:animate-pulse"}`} />
                        <span className={`w-full rounded-full ${speakersState === "idle" ? "h-1 bg-ds-border" : "h-2 bg-vasto-cyan motion-safe:animate-pulse"}`} />
                    </div>
                    <Button variant="secondary" className="mt-4 w-full" onClick={() => toggleDevice(setSpeakersState, speakersState)}>{speakersState === "idle" ? "Test speakers" : speakersState === "testing" ? "Finish test" : "Test again"}</Button>
                </div>
            </div>
        </section>
    );
}

export default DeviceTest;
