import {
  OffthreadVideo,
  AbsoluteFill,
  Series,
  Audio,
  staticFile,
  Sequence,
  Img
} from "remotion"
import { ScheduledMessageList } from "./ScheduledMessageList"
import { useAudioData } from "@remotion/media-utils"
import { Header } from "./Header"
import { gameplays } from "@/constants/gameplays"
import { names } from "@/constants/names"
import {
  CHAT_SCREEN_START_Y,
  CHAT_SCREEN_WIDTH,
  FPS,
  FULL_SCREEN_START_Y,
  FULL_SCREEN_WIDTH
} from "@/constants/videoConfig"
import { AppScreen } from "./AppScreen"
import { Callout, ScheduledMessage } from "@/types"
import { loadFont } from "@remotion/fonts"
import { DOWNLOAD_HUBB_DURATION_MS } from "@/constants/videoConfig"
import { toDurationInFrames } from "@/lib/helpers"

const SF_ARABIC = "SF-Arabic"

loadFont({
  family: SF_ARABIC,
  url: staticFile("/fonts/SF-Arabic.ttf"),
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
  isDynamic: boolean
}> = ({
  callout,
  preCalloutGroups,
  postCalloutGroups,
  preCalloutDurations,
  postCalloutDurations,
  selectedPlaybackRate,
  selectedVideoIndex,
  selectedAvatarSrc,
  selectedNameIndex,
  isDynamic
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

      {/* Main content */}
      <AbsoluteFill style={{ fontFamily: SF_ARABIC }}>
        <div className="flex items-center justify-center">
          <div
            style={{
              marginTop: isDynamic ? CHAT_SCREEN_START_Y : FULL_SCREEN_START_Y,
              width: isDynamic ? CHAT_SCREEN_WIDTH : FULL_SCREEN_WIDTH
            }}
          >
            <Sequence durationInFrames={notificationData.durationInSeconds * FPS} layout="none">
              <Audio src={notificationSrc} volume={0.4} />
            </Sequence>

            <Series>
              {/* Chat before */}
              {preCalloutGroups.map((group, i) => (
                <Series.Sequence
                  key={`before-${i}`}
                  durationInFrames={preCalloutDurations[i]}
                  layout="none"
                >
                  <Header name={names[selectedNameIndex].label} avatarSrc={selectedAvatarSrc} />
                  <ScheduledMessageList
                    isDynamic={isDynamic}
                    scheduledMessages={group}
                    playbackRate={selectedPlaybackRate}
                  />
                </Series.Sequence>
              ))}

              {/* App store preview */}
              <Series.Sequence
                durationInFrames={toDurationInFrames(
                  DOWNLOAD_HUBB_DURATION_MS,
                  selectedPlaybackRate
                )}
                layout="none"
              >
                <div className="w-full flex justify-center">
                  <Img src={staticFile("/hubb-app-store-screenshot.png")} className="w-4/5" />
                </div>
                <Audio
                  src={staticFile("/sounds/download-hubb.mp3")}
                  playbackRate={selectedPlaybackRate}
                  muted={!isDynamic}
                />
              </Series.Sequence>

              {/* App screen */}
              {callout && (
                <Series.Sequence durationInFrames={callout.durationInFrames} layout="none">
                  <AppScreen
                    text={callout.text}
                    messages={callout.messages}
                    sentimentEmoji={callout.sentimentEmoji}
                  />
                  <Audio
                    src={callout.audioUrl}
                    playbackRate={selectedPlaybackRate}
                    muted={!isDynamic}
                  />
                </Series.Sequence>
              )}

              {/* Chat after */}
              {postCalloutGroups.map((group, i) => (
                <Series.Sequence
                  key={`after-${i}`}
                  durationInFrames={postCalloutDurations[i]}
                  layout="none"
                >
                  <Header name={names[selectedNameIndex].label} avatarSrc={selectedAvatarSrc} />
                  <ScheduledMessageList
                    isDynamic={isDynamic}
                    scheduledMessages={group}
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
