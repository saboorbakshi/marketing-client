import { useCurrentFrame } from "remotion"
import { Message } from "./Message"
import { MessageRole } from "@/hooks/useMessages"

export type ScheduledMessage = {
  role: MessageRole
  text: string
  startFrame: number
}

type ScheduledMessageListProps = {
  scheduledMessages: ScheduledMessage[]
}

export function ScheduledMessageList({ scheduledMessages }: ScheduledMessageListProps) {
  const frame = useCurrentFrame()

  return (
    <div className="w-full p-6">
      {scheduledMessages.map(({ role, text, startFrame }, i) => {
        const isVisible = frame >= startFrame
        return isVisible ? <Message key={i} role={role} text={text} /> : null
      })}
    </div>
  )
}
