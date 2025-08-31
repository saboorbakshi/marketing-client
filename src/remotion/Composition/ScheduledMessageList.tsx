import { Series, useCurrentFrame } from "remotion"
import { Message } from "./Message"
import { MessageRole } from "@/hooks/useMessages"
import { Audio } from "remotion"

export type ScheduledMessage = {
  role: MessageRole
  text: string
  audioUrl: string
  durationInFrames: number
  startFrame: number
  isOnlyEmojis: boolean
  hasTail: boolean
}

type ScheduledMessageListProps = {
  scheduledMessages: ScheduledMessage[]
  playbackRate: number
}

export function ScheduledMessageList({
  scheduledMessages,
  playbackRate
}: ScheduledMessageListProps) {
  const frame = useCurrentFrame()

  return (
    <div className="w-full p-6">
      {scheduledMessages.map(({ role, text, startFrame, hasTail, isOnlyEmojis }, i) => {
        const isVisible = frame >= startFrame
        return isVisible ? (
          <Message
            key={i}
            role={role}
            text={text}
            isOnlyEmojis={isOnlyEmojis}
            hasTail={hasTail}
          />
        ) : null
      })}
      <Series>
        {scheduledMessages.map(({ audioUrl, durationInFrames }) =>
          durationInFrames === 0 ? null : (
            <Series.Sequence key={audioUrl} durationInFrames={durationInFrames}>
              <Audio src={audioUrl} playbackRate={playbackRate} />
            </Series.Sequence>
          )
        )}
      </Series>
    </div>
  )
}
