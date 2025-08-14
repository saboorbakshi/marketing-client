"use client"

import { Player } from "@remotion/player"
import { Main } from "../../remotion/Composition/Main"
import { useMemo } from "react"
import {
  formatMessagesAndCountLines,
  groupMessages,
  scheduleMessages
} from "../../../lib/helpers"
import { MESSAGES } from "../../../data/messages"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const FPS = 30
const VIDEO_WIDTH = 1080
const VIDEO_HEIGHT = 1920
const MAX_CHARS_PER_LINE = 34
const MAX_LINES_PER_SCENE = 14

export default function Page() {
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
    <div className="flex w-full h-full justify-center">
      <Tabs defaultValue="english" className="w-[25rem] flex flex-col gap-4 p-4">
        <TabsList className="w-full">
          <TabsTrigger value="english">English</TabsTrigger>
          <TabsTrigger value="arabic">Arabic</TabsTrigger>
        </TabsList>
        <TabsContent value="english" className="flex flex-col gap-4">
          <Player
            component={Main}
            inputProps={{
              scheduledGroups,
              sequenceDurationsInFrames
            }}
            durationInFrames={totalFrames}
            compositionWidth={VIDEO_WIDTH}
            compositionHeight={VIDEO_HEIGHT}
            fps={FPS}
            controls
            showVolumeControls
            style={{
              width: "100%"
            }}
          />
          <Button size="lg" className="w-full" onClick={() => {}}>
            Download Video
          </Button>
        </TabsContent>
        <TabsContent value="arabic">
          <Player
            component={Main}
            inputProps={{
              scheduledGroups,
              sequenceDurationsInFrames
            }}
            durationInFrames={totalFrames}
            compositionWidth={VIDEO_WIDTH}
            compositionHeight={VIDEO_HEIGHT}
            fps={FPS}
            controls
            showVolumeControls
            style={{
              width: "100%"
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
