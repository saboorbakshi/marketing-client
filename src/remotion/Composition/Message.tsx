import React from "react"
import { MessageRole } from "@/hooks/useMessages"

const VARIANTS = {
  sm: {
    textSize: { notOnlyEmojis: "text-base", onlyEmojis: "text-2xl" },
    containerMb: { withTail: "mb-3", withoutTail: "mb-1" },
    padY: "py-1.5",
    padX: "px-3",
    svgW: 18,
    svgH: 20,
    svgRight: "-right-1.75",
    svgLeft: "-left-1.75",
    rounded: "rounded-2xl"
  },
  md: {
    textSize: { notOnlyEmojis: "text-3xl", onlyEmojis: "text-5xl" },
    containerMb: { withTail: "mb-5", withoutTail: "mb-1.75" },
    padY: "py-3",
    padX: "px-5",
    svgW: 32,
    svgH: 36,
    svgRight: "-right-3.5",
    svgLeft: "-left-3.5",
    rounded: "rounded-3xl"
  },
  lg: {
    textSize: { notOnlyEmojis: "text-4xl", onlyEmojis: "text-6xl" },
    containerMb: { withTail: "mb-6", withoutTail: "mb-2" },
    padY: "py-4",
    padX: "px-6",
    svgW: 36,
    svgH: 42,
    svgRight: "-right-4",
    svgLeft: "-left-4",
    rounded: "rounded-4xl"
  }
} as const

type MessageProps = {
  role: MessageRole
  text: string
  isOnlyEmojis: boolean
  hasTail: boolean
  variant?: "sm" | "md" | "lg"
  dir?: "ltr" | "rtl"
}

export const Message: React.FC<MessageProps> = ({
  role,
  text,
  hasTail,
  isOnlyEmojis,
  variant = "lg",
  dir = "rtl"
}) => {
  const isSend = role === MessageRole.Sender
  const isRtl = dir === "rtl"

  const config = VARIANTS[variant]
  const textSize = isOnlyEmojis ? config.textSize.onlyEmojis : config.textSize.notOnlyEmojis
  const containerMb = hasTail ? config.containerMb.withTail : config.containerMb.withoutTail
  const bubbleBg = isSend ? "#383838" : "#015C4B"

  return (
    <div className={`w-full flex ${isSend ? "justify-start" : "justify-end"} ${containerMb}`}>
      <div
        className={`relative text-white ltr:text-left rtl:text-right ${textSize} ${config.padY} ${config.padX} ${config.rounded} whitespace-pre-line`}
        style={{ backgroundColor: bubbleBg }}
      >
        {text}
        {hasTail && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={config.svgW}
            height={config.svgH}
            viewBox="0 0 112 133"
            fill={bubbleBg}
            className={`absolute bottom-0 ${
              isRtl
                ? isSend
                  ? `${config.svgRight}`
                  : `${config.svgLeft} scale-x-[-1]`
                : isSend
                  ? `${config.svgLeft} scale-x-[-1]`
                  : `${config.svgRight}`
            }`}
          >
            <path d="M98.7223 129C58.7723 128.011 38.3638 121.497 6.27783 97C38.5274 68.4794 47.5816 46.2027 56.0556 1C48.7044 69.5441 54.3541 100.443 98.7223 129Z" />
          </svg>
        )}
      </div>
    </div>
  )
}
