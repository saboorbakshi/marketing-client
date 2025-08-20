import "../../styles/globals.css"
import { Composition } from "remotion"
import { Main } from "./Composition/Main"
import { useMemo } from "react"
import { computePlayerParameters } from "../../lib/helpers"
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../constants/videoConfig"
import { avatars } from "../../constants/avatars"
import { MessageRole } from "../../hooks/useMessages"

const selectedVideoIndex = 0
const selectedAvatarSrc = avatars[0].src
const selectedNameIndex = 0
const messages = Array.from({ length: 30 }, (_, i) => ({
  role: i % 2 === 0 ? MessageRole.Sender : MessageRole.Receiver,
  text: i.toString(),
  durationInSec: 1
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
