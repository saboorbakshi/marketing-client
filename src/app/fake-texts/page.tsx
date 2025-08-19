"use client"

import { useState } from "react"
import { computeInputParameters } from "../../../lib/helpers"
import { maleVoices, femaleVoices } from "@/constants/voices"
import { RemotionPlayer } from "@/components/RemotionPlayer"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Background from "./background"
import { gameplays } from "@/constants/gameplays"
import { AudioOptions } from "@/components/AudioOptions"
import { Chat } from "./chat"
import { avatars } from "@/constants/avatars"
import { useAudio } from "@/hooks/useAudio"
import { ScheduledMessage } from "@/src/remotion/Composition/MessageList"

export default function Page() {
  const [selectedNameIndex, setSelectedNameIndex] = useState<number>(0)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0)
  const [selectedAvatarSrc, setSelectedAvatarSrc] = useState<string>(avatars[0].src)
  const [selectedMaleVoiceIndex, setSelectedMaleVoiceIndex] = useState<number>(0)
  const [selectedFemaleVoiceIndex, setSelectedFemaleVoiceIndex] = useState<number>(0)
  const [messages, setMessages] = useState<{role: string, text: string}[]>([])
  const [audios, setAudios] = useState<{url: string, durationMs: number}[]>([])

  const [scheduledGroups, setScheduledGroups] = useState<ScheduledMessage[][]>([])
  const [sequenceDurationsInFrames, setSequenceDurationsInFrames] = useState<number[]>([])
  const [durationInFrames, setDurationInFrames] = useState(120)
  
  const { isFetching, refetch } = useAudio({
    messages: messages.map((message: any) => ({ role: message.role, text: message.text })),
    senderVoice: femaleVoices[selectedFemaleVoiceIndex].label,
    receiverVoice: maleVoices[selectedMaleVoiceIndex].label
  })
  
  const handlePreview = async () => {
    const { data, error } = await refetch()
    let auds = []
    if (data) {
      for (const item of data) {
        auds.push({url: item.url, durationMs: item.durationMs})
      }
    }
    setAudios(auds)

    const input = messages.map((message: any, index: number) => {
      console.log(message.role, message.text, index)
      return {
        role: message.role,
        content: message.text,
        durationInSec: auds[index].durationMs / 1000
      }
    })

    console.log(input)

    const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = computeInputParameters(input)
    setScheduledGroups(scheduledGroups)
    setSequenceDurationsInFrames(sequenceDurationsInFrames)
    setDurationInFrames(totalFrames)
  }
  
  return (
    <div className="w-full flex">
      {/* Left column */}
      <div className="flex flex-col h-dvh w-[65%] border-r border-sidebar-border">
        <Tabs defaultValue="prompt" className="flex h-full min-h-0 flex-col gap-0">
          <TabsList className="h-navbar w-full shrink-0">
            <TabsTrigger value="prompt">Chat</TabsTrigger>
            <TabsTrigger value="background">Background</TabsTrigger>
            <TabsTrigger value="audio">Audio</TabsTrigger>
          </TabsList>

          <div className="flex-1 min-h-0">
            <TabsContent value="prompt" className="h-full overflow-auto">
              <Chat
                selectedAvatarSrc={selectedAvatarSrc}
                onSelectAvatarSrc={setSelectedAvatarSrc}
                setSelectedNameIndex={setSelectedNameIndex}
                setMessages={setMessages}
              />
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
                  selectedVoiceIndex={selectedMaleVoiceIndex}
                  onSelectVoiceIndex={setSelectedMaleVoiceIndex}
                />
                <AudioOptions
                  title="Female voice"
                  voices={femaleVoices}
                  selectedVoiceIndex={selectedFemaleVoiceIndex}
                  onSelectVoiceIndex={setSelectedFemaleVoiceIndex}
                />
              </div>
            </TabsContent>
          </div>
        </Tabs>

        <div className="flex gap-4 px-8 py-4 border-t border-sidebar-border bg-background">
          <Button variant="secondary" size="lg" className="flex-1">
            Randomize
          </Button>
          <Button 
            size="lg" 
            className="flex-1"
            onClick={handlePreview}
            disabled={isFetching}
          >
            {isFetching ? 'Loading...' : 'Render'}
          </Button>
        </div>
      </div>

      {/* Right column */}
      <div className="flex flex-col w-[35%] items-center justify-center">
        <div className="w-[75%]">
          <RemotionPlayer
            inputProps={{
              scheduledGroups: scheduledGroups,
              sequenceDurationsInFrames: sequenceDurationsInFrames,
              selectedVideoIndex: selectedVideoIndex,
              selectedAvatarSrc: selectedAvatarSrc,
              selectedRecipientIndex: selectedNameIndex
            }}
            durationInFrames={durationInFrames}
          />
          <Button size="lg" className="w-full mt-4">
            Download
          </Button>
        </div>
      </div>
    </div>
  )
}
