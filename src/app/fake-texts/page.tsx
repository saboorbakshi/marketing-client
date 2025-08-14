"use client"

import { useMemo } from "react"
import { computeInputParameters } from "../../../lib/helpers"
import { MESSAGES } from "../../../data/messages"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { RemotionPlayer } from "@/components/RemotionPlayer"
import { Button } from "@/components/ui/button"

export default function Page() {
  const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = useMemo(
    () => computeInputParameters(MESSAGES),
    []
  )

  return (
    <div className="grid w-full grid-cols-[1fr_23rem_23rem] h-[calc(100vh-var(--navbar-height))]">
      {/* Left column */}
      <div className="flex flex-col border-r border-sidebar-border p-4">
        {/* Whatever content up top */}
        <div className="flex-1 min-h-0 overflow-auto"></div>

        {/* Bottom buttons aligned with others */}
        <div className="mt-4 flex gap-2">
          <Button size="lg" className="flex-1">
            Generate
          </Button>
          <Button size="lg" className="flex-1">
            Preview Text
          </Button>
        </div>
      </div>

      {/* Middle column */}
      <div className="flex flex-col border-r border-sidebar-border p-4">
        <Tabs defaultValue="english" className="flex flex-col flex-1 gap-4">
          <TabsList className="w-full">
            <TabsTrigger value="english">English</TabsTrigger>
            <TabsTrigger value="arabic">Arabic</TabsTrigger>
          </TabsList>
          <TabsContent value="english" className="flex-1">
            <div className="w-full aspect-[1080/1920] bg-gray-100" />
          </TabsContent>
          <TabsContent value="arabic" className="flex-1">
            <div className="w-full aspect-[1080/1920] bg-gray-100" />
          </TabsContent>
        </Tabs>

        <Button size="lg" className="w-full mt-4">
          Preview Video
        </Button>
      </div>

      {/* Right column */}
      <div className="flex flex-col border-r border-sidebar-border p-4">
        <Tabs defaultValue="english" className="flex-1 flex flex-col gap-4">
          <TabsList className="w-full">
            <TabsTrigger value="english">English</TabsTrigger>
            <TabsTrigger value="arabic">Arabic</TabsTrigger>
          </TabsList>
          <TabsContent value="english" className="flex-1">
            <RemotionPlayer
              inputProps={{ scheduledGroups, sequenceDurationsInFrames }}
              durationInFrames={totalFrames}
            />
          </TabsContent>
          <TabsContent value="arabic" className="flex-1">
            <RemotionPlayer
              inputProps={{ scheduledGroups, sequenceDurationsInFrames }}
              durationInFrames={totalFrames}
            />
          </TabsContent>
        </Tabs>

        <Button size="lg" className="w-full mt-4">
          Download Arabic Video
        </Button>
      </div>
    </div>
  )
}
