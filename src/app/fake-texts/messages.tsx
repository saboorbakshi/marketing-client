"use client"

import Selector from "@/components/Selector"
// import { Input } from "@/components/ui/input"
// import { MIN_MSGS, MAX_MSGS } from "@/constants/numMessages"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Message } from "@/src/remotion/Composition/Message"
import { LoaderCircle } from "lucide-react"

const FORMATS = [
  { value: "dynamic", label: "Dynamic & Windowed" },
  { value: "static", label: "Static & Fullscreen" }
]

export function Messages({
  messages,
  handleGenerateMessages,
  isMessagesLoading,
  isDynamic,
  setIsDynamic
}: {
  // eslint-disable-next-line
  messages: any[]
  handleGenerateMessages: () => void
  isMessagesLoading: boolean
  isDynamic: boolean
  setIsDynamic: (isDynamic: boolean) => void
}) {
  return (
    <div className="h-full grid grid-cols-2 p-8 gap-4">
      <div className="w-full flex flex-col justify-between">
        <div className="flex flex-col gap-4">
          <Label>Format</Label>
          <Selector
            options={FORMATS}
            getLabel={(format) => format.label}
            selected={isDynamic ? FORMATS[0] : FORMATS[1]}
            onSelect={() => setIsDynamic(!isDynamic)}
          />
        </div>

        <Button
          onClick={handleGenerateMessages}
          className="w-full"
          disabled={isMessagesLoading}
          variant="secondary"
          size="lg"
        >
          {isMessagesLoading ? (
            <LoaderCircle className="animate-spin"></LoaderCircle>
          ) : (
            "Generate messages"
          )}
        </Button>
      </div>

      <div className="h-full flex items-center justify-center">
        <div className="h-full aspect-[1080/1920] overflow-y-auto bg-whatsapp p-3 font-sans">
          {/* eslint-disable-next-line */}
          {messages.map((message: any, index: number) => (
            <Message
              dir="ltr"
              variant="sm"
              key={index}
              role={message.role}
              text={message.enTextMultiline}
              isOnlyEmojis={message.isOnlyEmojis}
              hasTail={message.hasTail}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
