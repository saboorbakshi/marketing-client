"use client"

import { useMemo } from "react"
import { computeInputParameters } from "../../../lib/helpers"
import { MESSAGES } from "../../../data/messages"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { RemotionPlayer } from "@/components/RemotionPlayer"

export default function Page() {
  const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = useMemo(
    () => computeInputParameters(MESSAGES),
    []
  )

  return (
    <div className="flex w-full">
      <Tabs defaultValue="english" className="w-[22rem] flex flex-col gap-4 p-4">
        <TabsList className="w-full">
          <TabsTrigger value="english">English</TabsTrigger>
          <TabsTrigger value="arabic">Arabic</TabsTrigger>
        </TabsList>
        <TabsContent value="english" className="flex flex-col gap-4">
          <RemotionPlayer
            inputProps={{
              scheduledGroups,
              sequenceDurationsInFrames
            }}
            durationInFrames={totalFrames}
          />
          <Button size="lg" className="w-full" onClick={() => {}}>
            Download Video
          </Button>
        </TabsContent>
        <TabsContent value="arabic">
          <RemotionPlayer
            inputProps={{
              scheduledGroups,
              sequenceDurationsInFrames
            }}
            durationInFrames={totalFrames}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
