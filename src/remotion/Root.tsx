import "../../styles/globals.css"
import { Composition } from "remotion"
import { Main } from "./Composition/Main"
import { useMemo } from "react"
import { computePlayerParameters } from "../../lib/helpers"
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT, PLAYBACK_RATES } from "../../constants/videoConfig"
import { avatars } from "../../constants/avatars"
import { MessageRole } from "../../hooks/useMessages"

const selectedVideoIndex = 0
const selectedAvatarSrc = avatars[0].src
const selectedNameIndex = 0
const selectedPlaybackRate = PLAYBACK_RATES[0]
const messages = Array.from({ length: 30 }, (_, i) => ({
  role: i % 2 === 0 ? MessageRole.Sender : MessageRole.Receiver,
  text: i.toString(),
  audioUrl:
    "https://ccsqnztmzifpziwjlijp.supabase.co/storage/v1/object/public/audio-cache/30fe891c6e1b4c209607b0f940ae6447/1.mp3",
  durationInFrames: 128,
  hasTail: true,
  isOnlyEmojis: false
}))

export const RemotionRoot: React.FC = () => {
  const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = useMemo(
    () => computePlayerParameters(messages),
    []
  )

  return (
    <Composition
      id="Main"
      component={Main}
      defaultProps={{
        scheduledGroups,
        sequenceDurationsInFrames,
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
