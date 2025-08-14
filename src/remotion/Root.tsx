import "../../styles/globals.css"
import { Composition } from "remotion"
import { Main } from "./Composition/Main"
import { useMemo } from "react"
import { computeInputParameters } from "../../lib/helpers"
import { MESSAGES } from "../../data/messages"
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT } from "../../constants/videoConfig"

export const RemotionRoot: React.FC = () => {
  const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = useMemo(
    () => computeInputParameters(MESSAGES),
    []
  )

  return (
    <Composition
      id="Main"
      component={Main}
      defaultProps={{ scheduledGroups, sequenceDurationsInFrames }}
      durationInFrames={totalFrames}
      fps={FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  )
}
