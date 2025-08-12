import "./index.css"
import { Composition } from "remotion"
import { MyComposition } from "./Composition"
import { useMemo } from "react"
import { formatMessagesAndCountLines, groupMessages, scheduleMessages } from "./functions"
import { MESSAGES } from "./Messages"

const FPS = 30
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
      id="MyComp"
      component={MyComposition}
      defaultProps={{ scheduledGroups, sequenceDurationsInFrames }}
      durationInFrames={totalFrames}
      fps={FPS}
      width={1080}
      height={1920}
    />
  )
}
