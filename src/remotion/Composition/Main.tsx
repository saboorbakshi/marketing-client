import { OffthreadVideo, AbsoluteFill, Series, Audio, staticFile, Sequence } from "remotion"
import { ScheduledMessageList, type ScheduledMessage } from "./ScheduledMessageList"
import { useAudioData } from "@remotion/media-utils"
import { Header } from "./Header"
import { gameplays } from "@/constants/gameplays"
import { names } from "@/constants/names"
import { FPS } from "@/constants/videoConfig"
import { AppScreen } from "./AppScreen"
import { loadFont } from "@remotion/fonts"
import { Callout } from "@/src/app/fake-texts/page"

const CHAT_SCREEN_WIDTH = 810 // 0.75 * 1080
const CHAT_SCREEN_START_Y = 284 // estimate

const SF_ARABIC_ROUNDED = "SF-Arabic-Rounded"

loadFont({
  family: SF_ARABIC_ROUNDED,
  url: staticFile("/fonts/SF-Arabic-Rounded.ttf"),
  weight: "normal"
})

export const Main: React.FC<{
  callout: Callout | undefined
  splitIndex: number | undefined
  scheduledGroups: ScheduledMessage[][]
  sequenceDurationsInFrames: number[]
  selectedPlaybackRate: number
  selectedVideoIndex: number
  selectedAvatarSrc: string
  selectedNameIndex: number
}> = ({
  callout,
  splitIndex,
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
    <AbsoluteFill dir="rtl">
      {/* Background video */}
      <AbsoluteFill>
        <OffthreadVideo
          src={gameplays[selectedVideoIndex].src}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Chat screen */}
      <AbsoluteFill className="font-sans">
        <div className="flex items-center justify-center">
          <div
            style={{
              marginTop: CHAT_SCREEN_START_Y,
              width: CHAT_SCREEN_WIDTH
            }}
            className="bg-whatsapp"
          >
            <Header name={names[selectedNameIndex].label} avatarSrc={selectedAvatarSrc} />
            <Sequence
              from={0}
              durationInFrames={notificationData.durationInSeconds * FPS}
              layout="none"
            >
              <Audio src={notificationSrc} volume={0.4} />
            </Sequence>
            {callout &&
              splitIndex !== undefined &&
              (() => {
                const postCalloutIndex = splitIndex + 1
                const before = scheduledGroups.slice(0, postCalloutIndex)
                const after = scheduledGroups.slice(postCalloutIndex)
                return (
                  <Series>
                    {/* Chat before */}
                    {before.map((scheduledGroup, i) => (
                      <Series.Sequence
                        key={`before-${i}`}
                        durationInFrames={sequenceDurationsInFrames[i]}
                        layout="none"
                      >
                        <ScheduledMessageList
                          scheduledMessages={scheduledGroup}
                          playbackRate={selectedPlaybackRate}
                        />
                      </Series.Sequence>
                    ))}

                    {/* App screen */}
                    <Series.Sequence durationInFrames={callout.durationInFrames} layout="none">
                      <AbsoluteFill style={{ fontFamily: SF_ARABIC_ROUNDED }}>
                        <div className="flex items-center justify-center">
                          <div
                            style={{ marginTop: CHAT_SCREEN_START_Y, width: CHAT_SCREEN_WIDTH }}
                            className="bg-white"
                          >
                            <AppScreen
                              text={callout.text}
                              sentimentEmoji={callout.sentimentEmoji}
                            />
                            <Audio src={callout.audioUrl} />
                          </div>
                        </div>
                      </AbsoluteFill>
                    </Series.Sequence>

                    {/* Chat after */}
                    {after.map((scheduledGroup, i) => (
                      <Series.Sequence
                        key={`after-${i}`}
                        durationInFrames={sequenceDurationsInFrames[before.length + i]}
                        layout="none"
                      >
                        <ScheduledMessageList
                          scheduledMessages={scheduledGroup}
                          playbackRate={selectedPlaybackRate}
                        />
                      </Series.Sequence>
                    ))}
                  </Series>
                )
              })()}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  )
}
