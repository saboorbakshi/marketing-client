import React from "react"

export enum MessageRole {
  Sender = "sender",
  Receiver = "receiver"
}

export type MessageProps = {
  role: MessageRole
  content: string
}

export const Message: React.FC<MessageProps> = ({ role, content }) => {
  const isSend = role === MessageRole.Sender

  return (
    <div className={`w-full flex ${isSend ? "justify-end" : "justify-start"} mt-3`}>
      <div
        className={`relative text-white text-4xl py-4 px-6 rounded-4xl whitespace-pre-line
          ${isSend ? "bg-[#015C4B]" : "bg-[#383838]"}`}
      >
        {content}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="42"
          viewBox="0 0 112 133"
          fill={isSend ? "#015C4B" : "#383838"}
          className={`absolute bottom-0 ${isSend ? "-right-4" : "-left-4 scale-x-[-1]"}`}
        >
          <path d="M98.7223 129C58.7723 128.011 38.3638 121.497 6.27783 97C38.5274 68.4794 47.5816 46.2027 56.0556 1C48.7044 69.5441 54.3541 100.443 98.7223 129Z" />
        </svg>
      </div>
    </div>
  )
}
