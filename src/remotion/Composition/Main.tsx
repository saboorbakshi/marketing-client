import { OffthreadVideo, AbsoluteFill, Series, Audio, staticFile, Sequence } from "remotion"
import { ScheduledMessageList, type ScheduledMessage } from "./ScheduledMessageList"
import { useAudioData } from "@remotion/media-utils"
import { Header } from "./Header"
import { gameplays } from "@/constants/gameplays"
import { names } from "@/constants/names"
import { FPS } from "@/constants/videoConfig"

const CHAT_SCREEN_WIDTH = 810 // 0.75 * 1080
const CHAT_SCREEN_START_Y = 284 // random

export const Main: React.FC<{
  scheduledGroups: ScheduledMessage[][]
  sequenceDurationsInFrames: number[]
  selectedPlaybackRate: number
  selectedVideoIndex: number
  selectedAvatarSrc: string
  selectedNameIndex: number
}> = ({
  scheduledGroups,
  sequenceDurationsInFrames,
  selectedPlaybackRate,
  selectedVideoIndex,
  selectedAvatarSrc,
  selectedNameIndex
}) => {
  const notificationSrc = staticFile("/sounds/notification.mp3")
  const notificationData = useAudioData(notificationSrc)

  if (!notificationData) return null

  return (
    <AbsoluteFill dir="rtl" className="font-sans">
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
            <Sequence
              from={0}
              durationInFrames={notificationData.durationInSeconds * FPS}
              layout="none"
            >
              <Audio src={notificationSrc} volume={0.4} />
            </Sequence>
            <Series>
              {scheduledGroups.map((scheduledGroup, i) => (
                <Series.Sequence
                  key={i}
                  durationInFrames={sequenceDurationsInFrames[i]}
                  layout="none"
                >
                  <ScheduledMessageList
                    scheduledMessages={scheduledGroup}
                    playbackRate={selectedPlaybackRate}
                  />
                </Series.Sequence>
              ))}
            </Series>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
