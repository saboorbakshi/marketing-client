"use client"

import { useMemo, useState, useEffect } from "react"
import {
  computePlayerParameters,
  computeTailFlags,
  isOnlyEmojis,
  rescheduleGroupsByPlaybackRate,
  toDurationInFrames,
  splitByIndex
} from "../../../lib/helpers"
import { maleVoices, femaleVoices } from "@/constants/voices"
import { RemotionPlayer } from "@/components/RemotionPlayer"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { gameplays } from "@/constants/gameplays"
import { AudioOptions } from "@/components/AudioOptions"
import { Messages } from "./messages"
import { avatars } from "@/constants/avatars"
import { AudioResponse, useAudioSingle } from "@/hooks/useAudioSingle"
import { useAudioBatch } from "@/hooks/useAudioBatch"
import { useMessages } from "@/hooks/useMessages"
import { splitTextByLength } from "../../../lib/helpers"
import { MAX_CHARS_PER_LINE, PLAYBACK_RATES } from "@/constants/videoConfig"
import { sentiments } from "@/constants/sentiments"
import { CALLOUT_MSG_COUNT, CALLOUT_PREFIX, CALLOUT_VOICE } from "@/constants/calloutConfig"
import { Callout, CalloutPlacement, ScheduledGroup } from "@/types"
import { useRenderVideo } from "@/hooks/useRenderVideo"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter
} from "@/components/ui/dialog"
import { LoaderCircle } from "lucide-react"
import Link from "next/link"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { names } from "@/constants/names"
import VideoCard from "@/components/VideoCard"
import Selector from "@/components/Selector"

const DEFAULT_TOTAL_FRAMES = 120

export default function Page() {
  // header
  const [selectedNameIndex, setSelectedNameIndex] = useState<number>(0)
  const [selectedAvatarSrc, setSelectedAvatarSrc] = useState<string>(avatars[0].src)
  // chat
  const [selectedSentimentIndex, setSelectedSentimentIndex] = useState<number>(0)
  // const [selectedNumMessages, setSelectedNumMessages] = useState<number>(MIN_MSGS)
  const [systemPrompt, setSystemPrompt] = useState<string>("")
  const [userPrompt, setUserPrompt] = useState<string>("")
  // background
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0)
  // voices
  const [selectedMaleVoiceIndex, setSelectedMaleVoiceIndex] = useState<number>(0)
  const [selectedFemaleVoiceIndex, setSelectedFemaleVoiceIndex] = useState<number>(0)
  // fetch
  // eslint-disable-next-line
  const [messages, setMessages] = useState<any[]>([])
  const [audios, setAudios] = useState<AudioResponse[]>([])
  const [calloutAudio, setCalloutAudio] = useState<AudioResponse | null>(null)
  // player
  const [isDynamic, setIsDynamic] = useState<boolean>(true)
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null)
  const [callout, setCallout] = useState<Callout | null>(null)
  const [calloutPlacement, setCalloutPlacement] = useState<CalloutPlacement | null>(null)
  const [selectedPlaybackRate, setSelectedPlaybackRate] = useState(PLAYBACK_RATES[0])
  const [scheduledGroups, setScheduledGroups] = useState<ScheduledGroup[]>([])
  const [groupDurationsInFrames, setGroupDurationsInFrames] = useState<number[]>([])
  const [totalFrames, setTotalFrames] = useState(DEFAULT_TOTAL_FRAMES)
  const [sentimentEmoji, setSentimentEmoji] = useState<string>(
    sentiments[selectedSentimentIndex].emoji
  )
  // render on AWS
  const [seconds, setSeconds] = useState(0)
  const { start, starting, progress, isPolling } = useRenderVideo()
  const isDone = progress?.type === "done"
  const isRendering = !isDone && (starting || isPolling || progress?.type === "progress")
  const fileName =
    `bg-${gameplays[selectedVideoIndex].value}` +
    `-male-voice-${maleVoices[selectedMaleVoiceIndex].value}` +
    `-female-voice-${femaleVoices[selectedFemaleVoiceIndex].value}` +
    `-playback-${selectedPlaybackRate}.mp4`
  const percentage =
    progress?.type === "done"
      ? 100
      : progress?.type === "progress"
        ? Math.floor(progress.progress * 100)
        : 0

  useEffect(() => {
    if (!isRendering) return
    setSeconds(0)
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isRendering])

  const { isFetching: isAudioBatchFetching, refetch: audioBatchRefetch } = useAudioBatch({
    // eslint-disable-next-line
    messages: messages.map((message: any) => ({ role: message.role, text: message.arText })),
    senderVoice: femaleVoices[selectedFemaleVoiceIndex].value,
    receiverVoice: maleVoices[selectedMaleVoiceIndex].value
  })

  const { isFetching: isAudioSingleFetching, refetch: audioSingleRefetch } = useAudioSingle({
    text: highlightIndex ? CALLOUT_PREFIX + messages[highlightIndex].arText : "",
    voice: CALLOUT_VOICE
  })

  const { isFetching: isMessagesFetching, refetch: messagesRefetch } = useMessages({
    sentiment: sentiments[selectedSentimentIndex].value,
    numMessages: 0,
    userPrompt: userPrompt,
    systemPrompt: systemPrompt
  })

  async function handleRender() {
    try {
      const clips = audios
      // eslint-disable-next-line
      const payloadMessages = messages.map((msg: any, i: number) => ({
        role: msg.role,
        text: msg.arText,
        audioUrl: clips[i].url,
        durationInFrames: toDurationInFrames(clips[i].durationMs, selectedPlaybackRate),
        isOnlyEmojis: msg.isOnlyEmojis,
        hasTail: msg.hasTail
      }))

      if (highlightIndex == null || calloutAudio == null) {
        // adding this here lines 105 and 107 type safety
        console.log("Highlight index is not present or callout audio is not present")
        return
      }

      await start({
        callout,
        calloutDurationMs: calloutAudio.durationMs,
        messages: payloadMessages,
        highlightIndex,
        playbackRate: selectedPlaybackRate,
        videoIndex: selectedVideoIndex,
        avatarSrc: selectedAvatarSrc,
        nameIndex: selectedNameIndex,
        fileName: fileName
      })
    } catch (e) {
      console.error("handleRender failed", e)
    }
  }

  async function handleDownload() {
    if (progress?.type === "done" && progress.url) {
      window.open(progress.url, "_blank")
    }
  }

  const handleRandomize = () => {
    setSelectedSentimentIndex(Math.floor(Math.random() * 3)) // 0–2
    setSelectedMaleVoiceIndex(Math.floor(Math.random() * 2)) // 0–3
    setSelectedFemaleVoiceIndex(Math.floor(Math.random() * 2)) // 0–3
    setSelectedVideoIndex(Math.floor(Math.random() * 19)) // 0–18
    setSelectedAvatarSrc(avatars[Math.floor(Math.random() * 6)].src) // 0-5
    setSelectedNameIndex(Math.floor(Math.random() * 8)) // 0-7

    const title = "Randomized selections"
    const desc =
      "Selections have been randomized. Randomizing audio does not affect the generated video."

    toast(title, {
      description: <span className="text-muted-foreground">{desc}</span>,
      duration: 2000,
      style: {
        borderRadius: "0",
        boxShadow: "none",
        fontSize: "14px",
        fontWeight: 400,
        fontFamily: "Manrope, sans-serif"
      },
      position: "bottom-left"
    })
  }

  const loadMessages = async () => {
    setMessages([])
    setHighlightIndex(null)
    setCallout(null)
    setScheduledGroups([])
    setGroupDurationsInFrames([])
    setTotalFrames(DEFAULT_TOTAL_FRAMES)
    setCalloutPlacement(null)

    const { data, error } = await messagesRefetch()
    console.log(data)
    if (error) {
      console.error("Failed to fetch messages", error)
      return
    }

    if (!data) return
    const { messages, highlightIndex } = data

    const tailFlags = computeTailFlags(messages.map((m) => m.role))
    const msgs = messages.map((message, i) => {
      return {
        role: message.role,
        enTextMultiline: splitTextByLength(message.en, MAX_CHARS_PER_LINE).text,
        arText: message.ar,
        isOnlyEmojis: isOnlyEmojis(message.ar),
        hasTail: tailFlags[i]
      }
    })

    setMessages(msgs)
    setHighlightIndex(highlightIndex)
    setSentimentEmoji(sentiments[selectedSentimentIndex].emoji)
  }

  const loadAudios = async () => {
    const [batchResponse, singleResponse] = await Promise.all([
      audioBatchRefetch(),
      audioSingleRefetch()
    ])

    const { data: batchData, error: batchError } = batchResponse
    const { data: singleData, error: singleError } = singleResponse

    if (batchError) {
      console.error("Failed to fetch batch audio", batchError)
      return { clips: [], calloutClip: null }
    }
    const clips = batchData ?? []
    setAudios(clips)

    if (singleError) {
      console.error("Failed to fetch single audio", singleError)
      return { clips, calloutClip: null }
    }
    const calloutClip = singleData ?? null
    setCalloutAudio(calloutClip)

    return { clips, calloutClip }
  }

  const handlePreview = async () => {
    const { clips, calloutClip } = await loadAudios()

    console.log("Before audio check:", {
      clips,
      clipsLength: clips?.length,
      calloutClip,
      selectedMaleVoiceIndex,
      selectedFemaleVoiceIndex
    })

    if (!clips?.length || !calloutClip) {
      console.log("Audio clips or callout clip unavailable")
      return
    }

    const playbackRate = selectedPlaybackRate

    if (highlightIndex == null) return
    const calloutDurationInFrames = toDurationInFrames(calloutClip.durationMs, playbackRate)
    const callout = {
      text: splitTextByLength(messages[highlightIndex].arText, MAX_CHARS_PER_LINE).text,
      messages: messages
        .slice(Math.max(0, highlightIndex - CALLOUT_MSG_COUNT), highlightIndex)
        // eslint-disable-next-line
        .map((message: any) => ({
          role: message.role,
          text: splitTextByLength(message.arText, MAX_CHARS_PER_LINE).text,
          isOnlyEmojis: message.isOnlyEmojis,
          hasTail: message.hasTail
        })),
      sentimentEmoji: sentimentEmoji,
      audioUrl: calloutClip.url,
      durationInFrames: calloutDurationInFrames
    }
    setCallout(callout)

    // eslint-disable-next-line
    const msgs = messages.map((message: any, i: number) => {
      return {
        role: message.role,
        text: message.arText,
        audioUrl: clips[i].url,
        durationInFrames: toDurationInFrames(clips[i].durationMs, playbackRate),
        isOnlyEmojis: message.isOnlyEmojis,
        hasTail: message.hasTail
      }
    })

    const { scheduledGroups, groupDurationsInFrames, totalFrames, calloutPlacement } =
      computePlayerParameters(msgs, highlightIndex, calloutDurationInFrames)
    setScheduledGroups(scheduledGroups)
    setGroupDurationsInFrames(groupDurationsInFrames)
    setTotalFrames(totalFrames)
    setCalloutPlacement(calloutPlacement)
  }

  const handlePlaybackRateSelect = (playbackRate: number) => {
    setSelectedPlaybackRate(playbackRate)

    if (!scheduledGroups.length || !callout || !calloutAudio || !calloutPlacement) return

    const calloutDurationInFrames = toDurationInFrames(calloutAudio.durationMs, playbackRate)
    setCallout({ ...callout, durationInFrames: calloutDurationInFrames })

    const { rescheduledGroups, groupDurationsInFrames, totalFrames } =
      rescheduleGroupsByPlaybackRate(
        scheduledGroups,
        calloutPlacement,
        calloutDurationInFrames,
        audios.map((audio) => audio.durationMs),
        playbackRate
      )
    setScheduledGroups(rescheduledGroups)
    setGroupDurationsInFrames(groupDurationsInFrames)
    setTotalFrames(totalFrames)
  }

  const { preCalloutGroups, postCalloutGroups, preCalloutDurations, postCalloutDurations } =
    useMemo(() => {
      if (!calloutPlacement) {
        return {
          preCalloutGroups: [],
          postCalloutGroups: [],
          preCalloutDurations: [],
          postCalloutDurations: []
        }
      }
      const gi = calloutPlacement.groupIndex
      const { before: preCalloutGroups, after: postCalloutGroups } = splitByIndex(
        scheduledGroups,
        gi
      )
      const { before: preCalloutDurations, after: postCalloutDurations } = splitByIndex(
        groupDurationsInFrames,
        gi
      )
      return { preCalloutGroups, postCalloutGroups, preCalloutDurations, postCalloutDurations }
    }, [scheduledGroups, groupDurationsInFrames, calloutPlacement])

  return (
    <div className="w-full flex">
      {/* Left column */}
      <Dialog>
        <div className="flex flex-col h-dvh w-[65%] border-r border-sidebar-border">
          <Tabs defaultValue="prompts" className="flex h-full min-h-0 flex-col gap-0">
            <TabsList className="h-navbar w-full shrink-0">
              <TabsTrigger value="prompts">Prompts</TabsTrigger>
              <TabsTrigger value="selections">Selections</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
            </TabsList>

            <div className="flex-1 min-h-0">
              <TabsContent value="messages" className="h-full">
                <Messages
                  messages={messages}
                  handleGenerateMessages={loadMessages}
                  isMessagesLoading={isMessagesFetching}
                  isDynamic={isDynamic}
                  setIsDynamic={setIsDynamic}
                />
              </TabsContent>

              <TabsContent value="selections" className="h-full overflow-auto">
                <div className="flex flex-col gap-12 p-8">
                  <div className="flex flex-col gap-4">
                    <Label>Sentiment</Label>
                    <Selector
                      options={sentiments}
                      getLabel={(sentiment) => `${sentiment.emoji} ${sentiment.label}`}
                      selected={sentiments[selectedSentimentIndex]}
                      onSelect={(sentiment) =>
                        setSelectedSentimentIndex(sentiments.indexOf(sentiment))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-4">
                      <Label>Name</Label>
                      <Select
                        value={selectedNameIndex.toString()}
                        onValueChange={(value) => setSelectedNameIndex(Number(value))}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Name" />
                        </SelectTrigger>
                        <SelectContent>
                          {names.map((name, index) => (
                            <SelectItem key={index} value={index.toString()}>
                              {name.meaning}&nbsp;&nbsp;({name.label})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4">
                    <Label>Profile</Label>
                    <div className="grid grid-cols-8 gap-4 mb-2">
                      {avatars.map((avatar, index) => (
                        <img
                          key={index}
                          src={avatar.src}
                          alt="Profile picture"
                          className={`w-full h-auto object-cover aspect-square cursor-pointer ${
                            selectedAvatarSrc === avatar.src
                              ? "outline-2 outline-offset-[2.5px] outline-black"
                              : ""
                          }`}
                          onClick={() => setSelectedAvatarSrc(avatar.src)}
                        />
                      ))}
                    </div>
                  </div>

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

                  <div className="flex flex-col gap-4">
                    <div className="text-lg">Background</div>
                    <div className="grid grid-cols-6 gap-4">
                      {gameplays.map((video, index) => (
                        <VideoCard
                          key={index}
                          video={video}
                          isSelected={selectedVideoIndex === index}
                          onSelect={() => setSelectedVideoIndex(index)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="prompts" className="h-full overflow-auto">
                <div className="grid grid-cols-2 p-8 gap-4">
                  <div className="flex flex-col gap-4">
                    <Label className="text-md">System prompt</Label>
                    <Textarea
                      value={systemPrompt}
                      onChange={(e) => setSystemPrompt(e.target.value)}
                    ></Textarea>
                  </div>
                  <div className="flex flex-col gap-4">
                    <Label className="text-md">User prompt</Label>
                    <Textarea
                      value={userPrompt}
                      onChange={(e) => setUserPrompt(e.target.value)}
                    ></Textarea>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>

          <div className="flex gap-4 px-8 py-4 border-t border-sidebar-border bg-background">
            <Button variant="secondary" size="lg" className="flex-1" onClick={handleRandomize}>
              Randomize selections
            </Button>
            <Button
              size="lg"
              className="flex-1"
              onClick={handlePreview}
              disabled={isAudioBatchFetching || isAudioSingleFetching || messages.length == 0}
            >
              {isAudioBatchFetching || isAudioSingleFetching ? (
                <LoaderCircle className="animate-spin"></LoaderCircle>
              ) : (
                "Generate video"
              )}
            </Button>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col w-[35%] items-center justify-center">
          <div className="w-[75%] flex flex-col gap-4">
            <RemotionPlayer
              inputProps={{
                callout: callout,
                preCalloutGroups: preCalloutGroups,
                postCalloutGroups: postCalloutGroups,
                preCalloutDurations: preCalloutDurations,
                postCalloutDurations: postCalloutDurations,
                selectedPlaybackRate: selectedPlaybackRate,
                selectedVideoIndex: selectedVideoIndex,
                selectedAvatarSrc: selectedAvatarSrc,
                selectedNameIndex: selectedNameIndex,
                isDynamic: isDynamic
              }}
              durationInFrames={totalFrames}
            />
            <Selector
              className="grid-cols-4"
              options={PLAYBACK_RATES}
              getLabel={(playbackRate) => `${playbackRate}x`}
              selected={selectedPlaybackRate}
              onSelect={handlePlaybackRateSelect}
            />
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="w-full"
                onClick={handleRender}
                disabled={messages.length == 0 || audios.length == 0}
              >
                Download video
              </Button>
            </DialogTrigger>
          </div>
        </div>

        <DialogContent showCloseButton={false}>
          <DialogTitle className="font-normal text-lg">Rendering Video</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Rendering your video on AWS Lambda. Once complete, make sure to download or click
            the link before closing the tab.
          </DialogDescription>
          <DialogHeader>
            <div className="flex justify-between">
              <div className="text-sm text-muted-foreground">{seconds}s</div>
              <div className="text-sm text-muted-foreground">{percentage}%</div>
            </div>
            <Progress className="rounded-none" value={percentage} />
            {progress?.type == "done" && (
              <Link
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground"
                href={progress.url}
              >
                {progress.url}
              </Link>
            )}
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant={"outline"} disabled={isRendering}>
                Close
              </Button>
            </DialogClose>
            <Button disabled={isRendering || !isDone} onClick={handleDownload}>
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
