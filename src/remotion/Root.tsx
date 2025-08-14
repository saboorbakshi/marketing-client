import "../../styles/globals.css"
import { Composition } from "remotion"
import { Main } from "./Composition/Main"
import { useMemo } from "react"
import { formatMessagesAndCountLines, groupMessages, scheduleMessages } from "../../lib/helpers"
import { MESSAGES } from "../../data/messages"

const FPS = 30
const VIDEO_WIDTH = 1080
const VIDEO_HEIGHT = 1920
const MAX_CHARS_PER_LINE = 34
const MAX_LINES_PER_SCENE = 14

export const RemotionRoot: React.FC = () => {
  const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = useMemo(() => {
    const formattedMessages = formatMessagesAndCountLines(MESSAGES, MAX_CHARS_PER_LINE)
    const groupedMessages = groupMessages(formattedMessages, MAX_LINES_PER_SCENE)
    const scheduledGroups = groupedMessages.map((group) => scheduleMessages(group, FPS))
    const sequenceDurationsInFrames = groupedMessages.map((group) =>
      group.reduce((sum, msg) => sum + Math.round(msg.durationInSec * FPS), 0)
    )
    const totalFrames = sequenceDurationsInFrames.reduce(
      (sum, frameCount) => sum + frameCount,
      0
    )

    return { scheduledGroups, sequenceDurationsInFrames, totalFrames }
  }, [])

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
