"use client"

import { useMemo, useState } from "react"
import { computeInputParameters } from "../../../lib/helpers"
import { MESSAGES } from "../../../data/messages"

import { RemotionPlayer } from "@/components/RemotionPlayer"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Background from "./background"
import { gameplays } from "@/constants/gameplays"
import { AudioOptions } from "@/components/AudioOptions"
import { maleVoices, femaleVoices } from "@/constants/voices"
import { Chat } from "./chat"

export default function Page() {
  const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = useMemo(
    () => computeInputParameters(MESSAGES),
    []
  )

  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0)
  const [selectedMaleVoice, setSelectedMaleVoice] = useState<string | null>(null)
  const [selectedFemaleVoice, setSelectedFemaleVoice] = useState<string | null>(null)

  return (
    <div className="w-full flex">
      {/* Left column */}
      <div className="flex flex-col h-dvh w-[65%] border-r border-sidebar-border">
        <Tabs defaultValue="prompt" className="flex h-full min-h-0 flex-col gap-0">
          <TabsList className="h-[var(--navbar-height)] w-full shrink-0">
            <TabsTrigger value="prompt">Chat</TabsTrigger>
            <TabsTrigger value="background">Background</TabsTrigger>
            <TabsTrigger value="audio">Audio</TabsTrigger>
          </TabsList>

          <div className="flex-1 min-h-0">
            <TabsContent value="prompt" className="h-full overflow-auto">
              <Chat></Chat>
            </TabsContent>

            <TabsContent value="background" className="h-full overflow-auto">
              <Background
                gameplays={gameplays}
                selectedVideoIndex={selectedVideoIndex}
                handleVideoSelect={setSelectedVideoIndex}
              ></Background>
            </TabsContent>

            <TabsContent value="audio" className="h-full overflow-auto">
              <div className="flex flex-col gap-12 p-8">
                <AudioOptions
                  title="Male voice"
                  voices={maleVoices}
                  selectedVoice={selectedMaleVoice}
                  onSelectVoice={setSelectedMaleVoice}
                />
                <AudioOptions
                  title="Female voice"
                  voices={femaleVoices}
                  selectedVoice={selectedFemaleVoice}
                  onSelectVoice={setSelectedFemaleVoice}
                />
              </div>
            </TabsContent>
          </div>
        </Tabs>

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
      <div className="flex flex-col w-[35%] items-center justify-center">
        <div className="w-[75%]">
          <RemotionPlayer
            inputProps={{ scheduledGroups, sequenceDurationsInFrames, selectedVideoIndex }}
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
