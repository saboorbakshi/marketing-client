"use client"

import { useMemo, useState } from "react"
import { computeInputParameters } from "../../../lib/helpers"
import { MESSAGES } from "../../../data/messages"

import { RemotionPlayer } from "@/components/RemotionPlayer"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import Background from "./background"
import { gameplays } from "@/constants/gameplays"

export default function Page() {
  const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = useMemo(
    () => computeInputParameters(MESSAGES),
    []
  )

  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0)

  const handleVideoSelect = (index: number) => {
    setSelectedVideoIndex(index)
  }
  
  return (
    <div className="w-full flex">
      {/* Left column */}
      <div className="flex flex-col h-dvh w-3/5 border-r border-sidebar-border">
        {/* padding wrapper must allow shrinking */}
        <div className="flex-1 min-h-0 px-0">
          <Tabs defaultValue="prompt" className="flex h-full min-h-0 flex-col gap-0">
            {/* fixed-height tab list */}
            <TabsList className="h-[var(--navbar-height)] w-full shrink-0">
              <TabsTrigger value="prompt">Prompt</TabsTrigger>
              <TabsTrigger value="background">Background</TabsTrigger>
              <TabsTrigger value="audio">Audio</TabsTrigger>
            </TabsList>

            {/* content area must be allowed to shrink */}
            <div className="flex-1 min-h-0">
              <TabsContent value="prompt" className="flex h-full min-h-0 flex-col p-0">
                {/* Scrollable area */}
                <ScrollArea className="flex-1 overflow-hidden">
                  <div className="space-y-4 p-2">
                    {[...Array(10)].map((_, i) => (
                      <div key={i} className="text-9xl">
                        Prompt
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="background" className="h-full overflow-auto">
                <Background
                  gameplays={gameplays}
                  selectedVideoIndex={selectedVideoIndex}
                  handleVideoSelect={handleVideoSelect}
                ></Background>
              </TabsContent>

              <TabsContent value="audio" className="h-full overflow-auto">
                <div>Audio</div>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Buttons pinned to the bottom of the column */}
        <div className="flex gap-4 p-4 border-t border-sidebar-border bg-background">
          <Button variant="secondary" size="lg" className="flex-1">
            Randomize
          </Button>
          <Button size="lg" className="flex-1">
            Preview
          </Button>
        </div>
      </div>

      {/* Right column */}
      <div className="flex flex-col w-2/5 items-center pt-[var(--navbar-height)]">
        <div className="w-[70%]">
          <RemotionPlayer
            inputProps={{ scheduledGroups, sequenceDurationsInFrames }}
            durationInFrames={totalFrames}
          />
          <Button size="lg" className="w-full mt-4">
            Download Video
          </Button>
        </div>
      </div>
    </div>
  )
}
