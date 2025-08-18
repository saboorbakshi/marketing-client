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

export default function Page() {
  const [selectedRecipientIndex, setSelectedRecipientIndex] = useState<number>(0)
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0)
  const [selectedAvatarSrc, setSelectedAvatarSrc] = useState<string>(avatars[0].src)
  const [selectedMaleVoiceIndex, setSelectedMaleVoiceIndex] = useState<number>(0)
  const [selectedFemaleVoiceIndex, setSelectedFemaleVoiceIndex] = useState<number>(0)
  const [messages, setMessages] = useState<any>([])
  const [audios, setAudios] = useState<any>([])
  const [preview, setPreview] = useState<any>([[], [], 120]) // default values
  
  const { isFetching, refetch } = useAudio({
    messages: messages.map((message: any) => ({ role: message[0], text: message[5] })),
    senderVoice: femaleVoices[selectedFemaleVoiceIndex].label,
    receiverVoice: maleVoices[selectedFemaleVoiceIndex].label
  })
  
  const handlePreview = async () => {
    // check if messages generated or not
    // if not then fetch or prompt user for messages?
    const { data, error } = await refetch()
    setAudios(data)

    const input = messages.map((message: any, index: number) => ({
      role: message[0],
      content: message[5],
      // duration need to check of this is fine else use exact ms
      durationInSec: audios[index].durationMs / 1000
    }))

    const { scheduledGroups, sequenceDurationsInFrames, totalFrames } = computeInputParameters(input)
    setPreview([scheduledGroups, sequenceDurationsInFrames, totalFrames])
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
                setSelectedRecipientIndex={setSelectedRecipientIndex}
                messages={messages}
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
            {isFetching ? 'Loading...' : 'Preview'}
          </Button>
        </div>
      </div>

      {/* Right column */}
      <div className="flex flex-col w-[35%] items-center justify-center">
        <div className="w-[75%]">
          <RemotionPlayer
            inputProps={{
              scheduledGroups: preview[0],
              sequenceDurationsInFrames: preview[1],
              selectedVideoIndex: selectedVideoIndex,
              selectedAvatarSrc: selectedAvatarSrc,
              selectedRecipientIndex: selectedRecipientIndex
            }}
            durationInFrames={preview[2]}
          />
          <Button size="lg" className="w-full mt-4">
            Download Video
          </Button>
        </div>
      </div>
    </div>
  )
}
