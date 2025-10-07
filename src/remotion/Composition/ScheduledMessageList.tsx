import { Series, useCurrentFrame } from "remotion"
import { Message } from "./Message"
import { Audio } from "remotion"
import { ScheduledMessage } from "@/types"

type ScheduledMessageListProps = {
  isDynamic: boolean
  scheduledMessages: ScheduledMessage[]
  playbackRate: number
}

export function ScheduledMessageList({
  isDynamic,
  scheduledMessages,
  playbackRate
}: ScheduledMessageListProps) {
  const frame = useCurrentFrame()

  return (
    <div className="w-full p-6 bg-whatsapp">
      {scheduledMessages.map(({ role, text, startFrame, hasTail, isOnlyEmojis }, i) => {
        const isVisible = isDynamic ? frame >= startFrame : true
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
              <Audio src={audioUrl} playbackRate={playbackRate} muted={!isDynamic}/>
            </Series.Sequence>
          )
        )}
      </Series>
    </div>
  )
}
