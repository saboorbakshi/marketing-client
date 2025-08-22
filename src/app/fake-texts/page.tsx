"use client"

import { useState } from "react"
import {
  computePlayerParameters,
  computeTailFlags,
  isOnlyEmojis,
  rescheduleByPlaybackRate,
  toDurationInFrames
} from "../../../lib/helpers"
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
import { ScheduledMessage } from "@/src/remotion/Composition/ScheduledMessageList"
import { useMessages } from "@/hooks/useMessages"
import { splitTextByLength } from "../../../lib/helpers"
import { MAX_CHARS_PER_LINE, PLAYBACK_RATES } from "@/constants/videoConfig"
import { cn } from "@/lib/utils"

export default function Page() {
  // header
  const [selectedNameIndex, setSelectedNameIndex] = useState<number>(0)
  const [selectedAvatarSrc, setSelectedAvatarSrc] = useState<string>(avatars[0].src)
  // chat
  const [selectedSentiment, setSelectedSentiment] = useState<string | undefined>()
  const [selectedNumMessages, setSelectedNumMessages] = useState<number | undefined>()
  // background
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0)
  // voices
  const [selectedMaleVoiceIndex, setSelectedMaleVoiceIndex] = useState<number>(0)
  const [selectedFemaleVoiceIndex, setSelectedFemaleVoiceIndex] = useState<number>(0)
  // fetch (explicit types + null)
  const [messages, setMessages] = useState<any[]>([])
  const [audios, setAudios] = useState<any[]>([])
  // player
  const [selectedPlaybackRate, setSelectedPlaybackRate] = useState(PLAYBACK_RATES[0])
  const [scheduledGroups, setScheduledGroups] = useState<ScheduledMessage[][]>([])
  const [sequenceDurationsInFrames, setSequenceDurationsInFrames] = useState<number[]>([])
  const [durationInFrames, setDurationInFrames] = useState(120)

  const { isFetching: isAudioFetching, refetch: audioRefetch } = useAudio({
    messages: messages.map((message: any) => ({ role: message.role, text: message.arText })),
    senderVoice: femaleVoices[selectedFemaleVoiceIndex].value,
    receiverVoice: maleVoices[selectedMaleVoiceIndex].value
  })

  const { isFetching: isMessagesFetching, refetch: messagesRefetch } = useMessages({
    sentiment: selectedSentiment,
    numMessages: selectedNumMessages
  })

  const loadMessages = async () => {
    const { data, error } = await messagesRefetch()
    if (error) {
      console.log("Failed to fetch messages")
      return
    }
    if (data?.messages) {
      const msgs: any[] = []
      const tailFlags = computeTailFlags(data.messages.map((msg: any) => msg.role))
      data.messages.forEach((msg: any, i: number) => {
        const { text } = splitTextByLength(msg.en, MAX_CHARS_PER_LINE)
        msgs.push({
          role: msg.role,
          enTextMultiline: text,
          arText: msg.ar,
          isOnlyEmojis: isOnlyEmojis(msg.ar),
          hasTail: tailFlags[i]
        })
      })
      setMessages(msgs)
    }
  }

  const loadAudios = async () => {
    const { data, error } = await audioRefetch()
    if (error) {
      console.log("Failed to fetch messages")
      return
    }
    const clips = data ?? []
    setAudios(clips)
    return clips
  }

  const handlePreview = async () => {
    const clips = await loadAudios()

    if (!clips?.length) {
      console.log("No audio clips present")
      return
    }

    const input = messages.map((msg: any, i: number) => {
      return {
        role: msg.role,
        text: msg.arText,
        audioUrl: clips[i].url,
        durationInFrames: toDurationInFrames(clips[i].durationMs, selectedPlaybackRate),
        isOnlyEmojis: msg.isOnlyEmojis,
        hasTail: msg.hasTail
      }
    })

    const { scheduledGroups, sequenceDurationsInFrames, totalFrames } =
      computePlayerParameters(input)
    setScheduledGroups(scheduledGroups)
    setSequenceDurationsInFrames(sequenceDurationsInFrames)
    setDurationInFrames(totalFrames)
  }

  const handlePlaybackRateSelect = (playbackRate: number) => {
    setSelectedPlaybackRate(playbackRate)

    if (!scheduledGroups.length) return

    const { rescheduledGroups, sequenceDurationsInFrames, totalFrames } =
      rescheduleByPlaybackRate(
        scheduledGroups,
        audios.map((audio) => audio.durationMs),
        playbackRate
      )
    setScheduledGroups(rescheduledGroups)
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
                setSelectedAvatarSrc={setSelectedAvatarSrc}
                selectedNameIndex={selectedNameIndex}
                setSelectedNameIndex={setSelectedNameIndex}
                setMessages={setMessages}
                selectedSentiment={selectedSentiment}
                setSelectedSentiment={setSelectedSentiment}
                selectedNumMessages={selectedNumMessages}
                setSelectedNumMessages={setSelectedNumMessages}
                messages={messages}
                handleGenerateMessages={loadMessages}
                isMessagesLoading={isMessagesFetching}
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
            disabled={isAudioFetching}
          >
            {isAudioFetching ? "Loading..." : "Generate video"}
          </Button>
        </div>
      </div>

      {/* Right column */}
      <div className="flex flex-col w-[35%] items-center justify-center">
        <div className="w-[75%] flex flex-col gap-4">
          <RemotionPlayer
            inputProps={{
              scheduledGroups: scheduledGroups,
              sequenceDurationsInFrames: sequenceDurationsInFrames,
              selectedPlaybackRate: selectedPlaybackRate,
              selectedVideoIndex: selectedVideoIndex,
              selectedAvatarSrc: selectedAvatarSrc,
              selectedNameIndex: selectedNameIndex
            }}
            durationInFrames={durationInFrames}
          />
          <div className="flex w-full gap-4">
            {PLAYBACK_RATES.map((playbackRate) => (
              <div
                key={playbackRate}
                onClick={() => handlePlaybackRateSelect(playbackRate)}
                className={cn(
                  "flex-1 bg-transparent border h-12 flex justify-center items-center cursor-pointer",
                  selectedPlaybackRate === playbackRate
                    ? "border-black text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {playbackRate}x
              </div>
            ))}
          </div>
          <Button size="lg" className="w-full">
            Download
          </Button>
        </div>
      </div>
    </div>
  )
}
