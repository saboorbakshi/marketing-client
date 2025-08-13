import { useCurrentFrame } from "remotion"
import { Message, MessageProps } from "./Message"

export type ScheduledMessage = MessageProps & {
  startFrame: number
}

export function MessageList({ scheduledMessages }: { scheduledMessages: ScheduledMessage[] }) {
  const frame = useCurrentFrame()

  return (
    <div className="w-full p-6">
      {scheduledMessages.map(({ role, content, startFrame }, i) => {
        const isVisible = frame >= startFrame
        return isVisible ? <Message key={i} role={role} content={content} /> : null
      })}
    </div>
  )
}
