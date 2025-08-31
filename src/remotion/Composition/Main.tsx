import { OffthreadVideo, AbsoluteFill, Series, Audio, staticFile, Sequence } from "remotion"
import { ScheduledMessageList } from "./ScheduledMessageList"
import { useAudioData } from "@remotion/media-utils"
import { Header } from "./Header"
import { gameplays } from "@/constants/gameplays"
import { names } from "@/constants/names"
import { CHAT_SCREEN_START_Y, CHAT_SCREEN_WIDTH, FPS } from "@/constants/videoConfig"
import { AppScreen } from "./AppScreen"
import { loadFont } from "@remotion/fonts"
import { Callout, ScheduledMessage } from "@/types"

const SF_ARABIC_ROUNDED = "SF-Arabic-Rounded"
loadFont({
  family: SF_ARABIC_ROUNDED,
  url: staticFile("/fonts/SF-Arabic-Rounded.ttf"),
  weight: "normal"
})

export const Main: React.FC<{
  callout: Callout | null
  preCalloutGroups: ScheduledMessage[][]
  postCalloutGroups: ScheduledMessage[][]
  preCalloutDurations: number[]
  postCalloutDurations: number[]
  selectedPlaybackRate: number
  selectedVideoIndex: number
  selectedAvatarSrc: string
  selectedNameIndex: number
}> = ({
  callout,
  preCalloutGroups,
  postCalloutGroups,
  preCalloutDurations,
  postCalloutDurations,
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
              (() => {
                return (
                  <Series>
                    {/* Chat before */}
                    {preCalloutGroups.map((group, i) => (
                      <Series.Sequence
                        key={`before-${i}`}
                        durationInFrames={preCalloutDurations[i]}
                        layout="none"
                      >
                        <ScheduledMessageList
                          scheduledMessages={group}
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
                            <Audio src={callout.audioUrl} playbackRate={selectedPlaybackRate} />
                          </div>
                        </div>
                      </AbsoluteFill>
                    </Series.Sequence>

                    {/* Chat after */}
                    {postCalloutGroups.map((group, i) => (
                      <Series.Sequence
                        key={`after-${i}`}
                        durationInFrames={postCalloutDurations[i]}
                        layout="none"
                      >
                        <ScheduledMessageList
                          scheduledMessages={group}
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
