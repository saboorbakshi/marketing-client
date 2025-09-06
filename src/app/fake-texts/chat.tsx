"use client"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { avatars } from "@/constants/avatars"
import { Message } from "@/src/remotion/Composition/Message"
import { names } from "@/constants/names"
import { sentiments } from "@/constants/sentiments"
import { MIN_MSGS, MAX_MSGS } from "@/constants/numMessages"
import { LoaderCircle } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function Chat({
  messages,
  selectedAvatarSrc,
  setSelectedAvatarSrc,
  selectedNameIndex,
  setSelectedNameIndex,
  selectedSentimentIndex,
  setSelectedSentimentIndex,
  selectedNumMessages,
  setSelectedNumMessages,
  handleGenerateMessages,
  isMessagesLoading,
  systemPrompt,
  setSystemPrompt,
  userPrompt,
  setUserPrompt
}: {
  // eslint-disable-next-line
  messages: any[]
  selectedAvatarSrc: string
  setSelectedAvatarSrc: (src: string) => void
  selectedNameIndex: number
  setSelectedNameIndex: (index: number) => void
  selectedSentimentIndex: number
  setSelectedSentimentIndex: (index: number) => void
  selectedNumMessages: number
  setSelectedNumMessages: (numMessages: number) => void
  handleGenerateMessages: () => void
  isMessagesLoading: boolean
  systemPrompt: string
  setSystemPrompt: (value: string) => void
  userPrompt: string
  setUserPrompt: (value: string) => void
}) {
  return (
    <div className="h-full grid grid-cols-2 p-8 gap-4">
      <div className="w-full flex flex-col gap-20">
        <div className="flex flex-col gap-4">
          <Label>Sentiment</Label>
          <Select
            value={selectedSentimentIndex.toString()}
            onValueChange={(value) => setSelectedSentimentIndex(Number(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sentiment" />
            </SelectTrigger>
            <SelectContent>
              {sentiments.map((sentiment, index) => (
                <SelectItem
                  key={index}
                  value={index.toString()}
                  className="flex items-center gap-2"
                >
                  {sentiment.emoji} <span>{sentiment.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Label>
            Number of messages ({MIN_MSGS}-{MAX_MSGS})
          </Label>
          <Input
            placeholder={`Number of messages (${MIN_MSGS}-${MAX_MSGS})`}
            type="number"
            value={selectedNumMessages}
            onChange={(e) =>
              setSelectedNumMessages(
                e.target.value === ""
                  ? MIN_MSGS
                  : isNaN(Number(e.target.value))
                    ? MIN_MSGS
                    : Number(e.target.value)
              )
            }
            min={MIN_MSGS}
            max={MAX_MSGS}
          />
          <Label>System prompt</Label>
          <Textarea value={systemPrompt} onChange={(e) => setSystemPrompt(e.target.value)}></Textarea>
          <Label>User prompt</Label>
          <Textarea value={userPrompt} onChange={(e) => setUserPrompt(e.target.value)}></Textarea>
          <Button
            onClick={handleGenerateMessages}
            className="w-full"
            disabled={isMessagesLoading}
            variant="secondary"
          >
            {isMessagesLoading ? (
              <LoaderCircle className="animate-spin"></LoaderCircle>
            ) : (
              "Generate messages"
            )}
          </Button>
        </div>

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
          <Label>Profile</Label>
          <div className="grid grid-cols-6 gap-4 mb-2">
            {avatars.map((avatar, index) => (
              <img
                key={index}
                src={avatar.src}
                alt="Profile picture"
                className={`w-full h-auto object-cover aspect-square rounded-full cursor-pointer ${
                  selectedAvatarSrc === avatar.src
                    ? "outline-2 outline-offset-[2.5px] outline-black"
                    : ""
                }`}
                onClick={() => setSelectedAvatarSrc(avatar.src)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="h-full flex items-center justify-center">
        <div className="h-full aspect-[1080/1920] overflow-y-auto bg-whatsapp px-3 font-sans">
          {/* eslint-disable-next-line */}
          {messages.map((message: any, index: number) => (
            <Message
              dir="ltr"
              variant="sm"
              key={index}
              role={message.role}
              text={message.enTextMultiline}
              isOnlyEmojis={message.isOnlyEmojis}
              hasTail={message.hasTail}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
