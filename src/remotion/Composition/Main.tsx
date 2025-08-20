import { OffthreadVideo, AbsoluteFill, Series } from "remotion"
import { ScheduledMessageList, type ScheduledMessage } from "./ScheduledMessageList"
import { Header } from "./Header"
import { gameplays } from "@/constants/gameplays"
import { names } from "@/constants/names"

const CHAT_SCREEN_WIDTH = 810 // 0.75 * 1080
const CHAT_SCREEN_START_Y = 284 // random

export const Main: React.FC<{
  scheduledGroups: ScheduledMessage[][]
  sequenceDurationsInFrames: number[]
  selectedVideoIndex: number
  selectedAvatarSrc: string
  selectedNameIndex: number
}> = ({
  scheduledGroups,
  sequenceDurationsInFrames,
  selectedVideoIndex,
  selectedAvatarSrc,
  selectedNameIndex
}) => {
  return (
    <AbsoluteFill className="font-sans">
      {/* Background video */}
      <AbsoluteFill>
        <OffthreadVideo
          src={gameplays[selectedVideoIndex].src}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Chat screen */}
      <AbsoluteFill>
        <div className="flex items-center justify-center">
          <div
            style={{
              marginTop: CHAT_SCREEN_START_Y,
              width: CHAT_SCREEN_WIDTH
            }}
            className="bg-whatsapp relative"
          >
            <Header
              recipientName={names[selectedNameIndex].label}
              avatarSrc={selectedAvatarSrc}
            />

            <Series>
              {scheduledGroups.map((scheduledGroup, i) => (
                <Series.Sequence
                  key={`scene-${i}`}
                  durationInFrames={sequenceDurationsInFrames[i]}
                  layout="none"
                >
                  <ScheduledMessageList scheduledMessages={scheduledGroup} />
                </Series.Sequence>
              ))}
            </Series>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
