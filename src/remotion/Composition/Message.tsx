import React from "react"
import { MessageRole } from "@/hooks/useMessages"

type MessageProps = {
  role: MessageRole
  text: string
  variant?: "sm" | "lg"
  dir?: "ltr" | "rtl"
}

export const Message: React.FC<MessageProps> = ({
  role,
  text,
  variant = "lg",
  dir = "rtl"
}) => {
  const isSend = role === MessageRole.Sender
  const isRtl = dir === "rtl"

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

  const bubbleBg = isSend ? "#383838" : "#015C4B"

  return (
    <div
      className={`w-full flex ${isSend ? "justify-start" : "justify-end"} ${cfg.containerMt}`}
    >
      <div
        className={`relative text-white ltr:text-left rtl:text-right ${cfg.textSize} ${cfg.padY} ${cfg.padX} ${cfg.rounded} whitespace-pre-line`}
        style={{ backgroundColor: bubbleBg }}
      >
        {text}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={cfg.svgW}
          height={cfg.svgH}
          viewBox="0 0 112 133"
          fill={bubbleBg}
          className={`absolute bottom-0 ${
            isRtl
              ? isSend
                ? `${cfg.svgRight}`
                : `${cfg.svgLeft} scale-x-[-1]`
              : isSend
                ? `${cfg.svgLeft} scale-x-[-1]`
                : `${cfg.svgRight}`
          }`}
        >
          <path d="M98.7223 129C58.7723 128.011 38.3638 121.497 6.27783 97C38.5274 68.4794 47.5816 46.2027 56.0556 1C48.7044 69.5441 54.3541 100.443 98.7223 129Z" />
        </svg>
      </div>
    </div>
  )
}
