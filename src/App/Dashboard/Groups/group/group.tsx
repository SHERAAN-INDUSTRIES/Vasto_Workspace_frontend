import React from "react";
import Message from "../message/message";
import TextArea from "../textArea";

const data = {
  "id": "msg_001",
  "type": "text",
  "sender": {
    "id": "user_1024",
    "name": "Alice",
    "profileImage": "https://cdn.example.com/avatars/user_1024.jpg"
  },
  "room": {
    "id": "room_7f3a9b2c",
    "name": "general-chat"
  },
  "text": "Hey everyone, are we still on for the call at 3 PM?",
  "status": "sent",
  "dateSent": new Date().toLocaleTimeString(),
  "timeSent": new Date().toLocaleDateString()
}

function GroupContainer(): React.JSX.Element {
    return (
        <div className="h-auto flex flex-1 flex-col">
            <div className="h-[60dvh] overflow-y-auto px-4 py-5 scrollbar-none">
                <Message sender={data.sender} text={data.text} status={data.status} dateSent={data.dateSent} timeSent={data.timeSent} />
            </div>
            <TextArea />
        </div>
    );
}

export default GroupContainer;
