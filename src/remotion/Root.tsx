import "../../styles/globals.css"
import { Composition } from "remotion"
import { Main } from "./Composition/Main"
import { useMemo } from "react"
import { computePlayerParameters, splitByIndex } from "../../lib/helpers"
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT, PLAYBACK_RATES } from "../../constants/videoConfig"
import { avatars } from "../../constants/avatars"
import { MessageRole } from "../../hooks/useMessages"
import { sentiments } from "@/constants/sentiments"

const highlightIndex = 16
const selectedVideoIndex = 0
const selectedAvatarSrc = avatars[0].src
const selectedNameIndex = 0
const selectedPlaybackRate = PLAYBACK_RATES[0]
const messages = Array.from({ length: 30 }, (_, i) => ({
  role: i % 2 === 0 ? MessageRole.Sender : MessageRole.Receiver,
  text: i.toString(),
  audioUrl:
    "https://ccsqnztmzifpziwjlijp.supabase.co/storage/v1/object/public/audio-cache/93889336478e41c3b0a459c281cf70b8/0.mp3",
  durationInFrames: 60,
  hasTail: true,
  isOnlyEmojis: false
}))
const callout = {
  text: "مرحبًا بكم في العالم",
  sentimentEmoji: sentiments[0].emoji,
  audioUrl:
    "https://ccsqnztmzifpziwjlijp.supabase.co/storage/v1/object/public/audio-cache/93889336478e41c3b0a459c281cf70b8/0.mp3",
  durationInFrames: 60
}

export const RemotionRoot: React.FC = () => {
  const { scheduledGroups, groupDurationsInFrames, totalFrames, calloutPlacement } = useMemo(
    () => computePlayerParameters(messages, highlightIndex, callout.durationInFrames),
    []
  )
  const { before: preCalloutGroups, after: postCalloutGroups } = splitByIndex(
    scheduledGroups,
    calloutPlacement.groupIndex
  )
  const { before: preCalloutDurations, after: postCalloutDurations } = splitByIndex(
    groupDurationsInFrames,
    calloutPlacement.groupIndex
  )

  return (
    <Composition
      id="Main"
      component={Main}
      defaultProps={{
        callout,
        preCalloutGroups,
        postCalloutGroups,
        preCalloutDurations,
        postCalloutDurations,
        selectedPlaybackRate,
        selectedVideoIndex,
        selectedAvatarSrc,
        selectedNameIndex
      }}
      durationInFrames={totalFrames}
      fps={FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  )
}
