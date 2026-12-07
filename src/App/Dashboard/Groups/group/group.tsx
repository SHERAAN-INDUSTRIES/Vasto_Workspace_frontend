import React from "react";
import Message from "../message/message";
import TextArea from "../textArea";

type Props = {
    privateMember?: string;
};

function GroupContainer({ privateMember }: Props): React.JSX.Element {
    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-4 py-5 scrollbar-none">
                <Message sender="Alex Morgan" time="9:41 AM" text="Good morning team. The new dashboard pass is ready for review." own={false} />
                <Message sender="You" time="9:43 AM" text="Nice. I’ll review the editor and meeting screens this morning." own={true} />
                <Message sender="Jamie Chen" time="9:45 AM" text="Can we review the responsive states together?" own={false} />
                {privateMember ? (
                    <Message sender={privateMember} time="10:02 AM" text="Thanks — this direct chat keeps the main channel focused." own={false} />
                ) : (
                    <Message sender="Sam Rivera" time="10:05 AM" text="The latest version is ready." own={false} />
                )}
            </div>
            <TextArea />
        </div>
    );
}

export default GroupContainer;
