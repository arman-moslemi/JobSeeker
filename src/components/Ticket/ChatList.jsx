import React, { useEffect, useRef } from "react";
import ChatBubble from "./ChatBubble";

export default function ChatList({
  messages = [],     // [{id, side, text, time, files}]
  className = "",
  emptyState = null, // مثلا <div className="p-6 text-center text-gray-500">هنوز پیامی ثبت نشده</div>
}) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className={`flex flex-col gap-3 p-4 bg-white ${className}`} dir="rtl">
      {messages.length === 0
        ? (emptyState)
        : messages.map((m, idx) => (
            <ChatBubble
              key={m.id ?? `${idx}-${m.time ?? ""}`}
              side={m.side}
              text={m.text}
              time={m.time}
              files={m.files}
            />
          ))
      }
      <div ref={endRef} />
    </div>
  );
}
