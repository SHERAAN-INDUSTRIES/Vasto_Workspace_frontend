import React from "react";
type Props = {
  sender: {
    id: string,
    name: string,
    profileImage: string
  },
  text: string,
  status: string,
  dateSent: string,
  timeSent:string
}

function Message({sender, text, status, dateSent, timeSent }: Props): React.JSX.Element {
    return (
        <div className={`group mb-4 flex items-start gap-3 justify-start`}>
            {sender.profileImage === "" ? <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-vasto-cyan/40 bg-vasto-blue/15 text-xs font-bold text-vasto-cyan">{sender.name.slice(0.1)}</span> : <img className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-vasto-cyan/40" src={sender.profileImage} rel="profile"/>}
            <div className={`max-w-[78%] flex flex-col gap-0.5 text-left`}>
                <div className="mb-1 flex items-center gap-2">
                    <strong className="text-sm text-ds-primary">{sender.name}</strong>
                    <button type="button" aria-label="Message actions" className="invisible text-ds-muted group-hover:visible focus-visible:visible">{status}</button>
                </div>
                <div className={`inline-block px-4 py-3 text-left text-sm leading-relaxed rounded-[0.9rem_0.35rem_0.9rem_0.9rem] border border-vasto-blue/40 bg-vasto-blue/20 text-ds-primary`}>
                    {text}
                </div>
                <span className="text-xs text-ds-muted">{dateSent} at {timeSent}</span>
            </div>
        </div>
    );
}

export default Message;
