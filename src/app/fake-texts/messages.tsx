"use client"

// import { Input } from "@/components/ui/input"
// import { MIN_MSGS, MAX_MSGS } from "@/constants/numMessages"
import { Button } from "@/components/ui/button"
import { Message } from "@/src/remotion/Composition/Message"
import { LoaderCircle } from "lucide-react"

export function Messages({
  messages,
  handleGenerateMessages,
  isMessagesLoading
}: {
  // eslint-disable-next-line
  messages: any[]
  handleGenerateMessages: () => void
  isMessagesLoading: boolean
}) {
  return (
    <div className="h-full grid grid-cols-2 p-8 gap-4">
      <div className="w-full flex flex-col gap-20">
        <div className="flex flex-col gap-4">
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
