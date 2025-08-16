import React from "react"

export enum MessageRole {
  Sender = "sender",
  Receiver = "receiver"
}

export type MessageVariant = "lg" | "sm"

export type MessageProps = {
  role: MessageRole
  content: string
  variant?: MessageVariant
}

export const Message: React.FC<MessageProps> = ({ role, content, variant = "lg" }) => {
  const isSend = role === MessageRole.Sender

  const cfg =
    variant === "sm"
      ? {
          containerMt: "mt-1",
          textSize: "text-md",
          padY: "py-1.5",
          padX: "px-3",
          svgW: 18,
          svgH: 20,
          svgRight: "-right-1.75",
          svgLeft: "-left-1.75",
          rounded: "rounded-2xl"
        }
      : {
          containerMt: "mt-3",
          textSize: "text-4xl",
          padY: "py-4",
          padX: "px-6",
          svgW: 36,
          svgH: 42,
          svgRight: "-right-4",
          svgLeft: "-left-4",
          rounded: "rounded-4xl"
        }

  const bubbleBg = isSend ? "#015C4B" : "#383838"

  return (
    <div
      className={`w-full flex ${isSend ? "justify-end" : "justify-start"} ${cfg.containerMt}`}
    >
      <div
        className={`relative text-white ${cfg.textSize} ${cfg.padY} ${cfg.padX} ${cfg.rounded} whitespace-pre-line`}
        style={{ backgroundColor: bubbleBg }}
      >
        {content}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={cfg.svgW}
          height={cfg.svgH}
          viewBox="0 0 112 133"
          fill={bubbleBg}
          className={`absolute bottom-0 ${
            isSend ? cfg.svgRight : `${cfg.svgLeft} scale-x-[-1]`
          }`}
        >
          <path d="M98.7223 129C58.7723 128.011 38.3638 121.497 6.27783 97C38.5274 68.4794 47.5816 46.2027 56.0556 1C48.7044 69.5441 54.3541 100.443 98.7223 129Z" />
        </svg>
      </div>
    </div>
  )
}
