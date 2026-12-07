import React from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faArrowUp} from "@fortawesome/free-solid-svg-icons/faArrowUp";

const title = "text-xl md:text-2xl font-heading font-bold";

function PageHeading({ name }: { name: string }):React.JSX.Element  {
    return (
        <div className="mb-5">
            <h1 className={title}>{name}</h1>
            <p className="mt-1 text-xs text-text-muted">Workspace / {name}</p>
        </div>
    );
}

function AssistantView():React.JSX.Element {

    //const [prompt, setPrompt] = useState("");
    return (
        <section>
            <PageHeading name="Spack . AI Assistant" />
            <div className="grid lg:grid-cols-[1fr_260px] gap-4 h-[calc(100%-70px)]">
                <div className={`bg-glass rounded-2xl p-5 flex flex-col min-h-135`}>
                    <h2 className="font-heading font-bold mb-5">Conversation</h2>
                    <div className="max-w-162.5">
                        <p className="font-semibold mb-3">Assistant response</p>
                        <div className="space-y-2">
                            <div className="h-2 rounded-full bg-glass-light w-full" />
                            <div className="h-2 rounded-full bg-glass-light w-5/6" />
                            <div className="h-2 rounded-full bg-glass-light w-4/6" />
                        </div>
                    </div>
                    <div className="mt-auto">
                        <div className={` mb-3 p-4 text-sm text-text-muted`}>Your prompt / message</div>
                        <div className={`h-auto p-3 max-h-2/4 flex items-center px-3 border border-border rounded-2xl`}>
                            <textarea placeholder="Ask anything..." className="scrollbar-none h-auto flex-1 bg-transparent outline-none text-sm" />
                            <button type="button" className="hover:cursor-pointer hover:bg-glass-transparent bg-glass-light transition-all hover:border-none p-2 px-3 rounded-full"><FontAwesomeIcon icon={faArrowUp}/></button>
                        </div>
                    </div>
                </div>
                <div className={`border border-border rounded-2xl p-4`}>
                    <h2 className="font-heading font-bold mb-4">Recent chats</h2>
                    <div className={"h-110 overflow-y-scroll scrollbar-thin scrollbar-thumb-cyan-300"}>
                        <button type="button" className="w-full h-16 text-left text-sm border-b border-glass-border text-text-secondary"><span className="mr-3 h-2 w-2 inline-block rounded-full border border-vasto-cyan" />Product strategy</button>
                        <button type="button" className="w-full h-16 text-left text-sm border-b border-glass-border text-text-secondary"><span className="mr-3 h-2 w-2 inline-block rounded-full border border-vasto-cyan" />Meeting recap</button>
                        <button type="button" className="w-full h-16 text-left text-sm border-b border-glass-border text-text-secondary"><span className="mr-3 h-2 w-2 inline-block rounded-full border border-vasto-cyan" />Project planning</button>
                        <button type="button" className="w-full h-16 text-left text-sm border-b border-glass-border text-text-secondary"><span className="mr-3 h-2 w-2 inline-block rounded-full border border-vasto-cyan" />Landing page copy</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AssistantView