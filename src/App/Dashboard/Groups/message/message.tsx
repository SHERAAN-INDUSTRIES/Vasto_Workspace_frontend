import React from "react";

type Props = { sender: string; time: string; text: string; own: boolean };

function Message({ sender, time, text, own }: Props): React.JSX.Element {
    return (
        <div className={`group mb-4 flex items-start gap-3 ${own ? "justify-end" : "justify-start"}`}>
            {!own ? <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-vasto-cyan/40 bg-vasto-blue/15 text-xs font-bold text-vasto-cyan">{sender.slice(0, 1)}</span> : null}
            <div className={`max-w-[78%] ${own ? "text-right" : "text-left"}`}>
                <div className="mb-1 flex items-center gap-2">
                    <strong className="text-sm text-ds-primary">{sender}</strong>
                    <span className="text-xs text-ds-muted">{time}</span>
                    <button type="button" aria-label="Message actions" className="invisible text-ds-muted group-hover:visible focus-visible:visible">•••</button>
                </div>
                <div className={`inline-block px-4 py-3 text-left text-sm leading-relaxed ${own ? "rounded-[0.9rem_0.35rem_0.9rem_0.9rem] border border-vasto-blue/40 bg-vasto-blue/20 text-ds-primary" : "rounded-[0.35rem_0.9rem_0.9rem_0.9rem] border border-ds-border bg-ds-raised text-ds-primary"}`}>
                    {text}
                </div>
            </div>
        </div>
    );
}

export default Message;
