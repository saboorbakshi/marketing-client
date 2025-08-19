"use client"

import { useRef, useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { avatars } from "@/constants/avatars"
import { Message } from "@/src/remotion/Composition/Message"
import { recipients } from "@/constants/recipients"
import { sentiments } from "@/constants/sentiments"

export function Chat({
  selectedAvatarSrc,
  setSelectedAvatarSrc,
  selectedNameIndex,
  setSelectedNameIndex,
  messages,
  setMessages,
  selectedSentiment,
  setSelectedSentiment,
  selectedNumMessages,
  setSelectedNumMessages,
  handleGenerateMessages,
  isMessagesLoading
}: {
  selectedAvatarSrc: string
  setSelectedAvatarSrc: (src: string) => void
  selectedNameIndex: number | undefined
  setSelectedNameIndex: (index: number) => void
  messages: any
  setMessages: (messages: any) => void
  selectedSentiment: string | undefined
  setSelectedSentiment: (sentiment: string) => void
  selectedNumMessages: number | undefined
  setSelectedNumMessages: (numMessages: number | undefined) => void
  handleGenerateMessages: () => void
  isMessagesLoading: boolean
}) {
  const [uploadedAvatars, setUploadedAvatars] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (files.length === 0) return

    const urls = files.map((f) => URL.createObjectURL(f))
    setUploadedAvatars((prev) => [...prev, ...urls])
    setSelectedAvatarSrc(urls[urls.length - 1])
  }

  useEffect(() => {
    return () => {
      uploadedAvatars.forEach((u) => URL.revokeObjectURL(u))
    }
  }, [uploadedAvatars])

  const allAvatars = [...avatars, ...uploadedAvatars.map((src) => ({ src }))]

  return (
    <div className="h-full grid grid-cols-2 p-8 gap-4">
      <div className="w-full flex flex-col gap-20">
        <div className="flex flex-col gap-4">
          <Select
            value={selectedSentiment}
            onValueChange={(value) => setSelectedSentiment(value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sentiment" />
            </SelectTrigger>
            <SelectContent>
              {sentiments.map((sentiment) => (
                <SelectItem
                  key={sentiment.value}
                  value={sentiment.value}
                  className="flex items-center gap-2"
                >
                  {sentiment.emoji} <span>{sentiment.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            placeholder="Number of messages (8-30)"
            type="number"
            value={selectedNumMessages ?? ""}
            onChange={(e) =>
              setSelectedNumMessages(
                e.target.value === ""
                  ? undefined
                  : isNaN(Number(e.target.value))
                    ? 8
                    : Number(e.target.value)
              )
            }
            min={8}
            max={30}
          />
          <Button
            onClick={handleGenerateMessages}
            className="w-full"
            disabled={isMessagesLoading}
            variant="secondary"
          >
            {isMessagesLoading ? "Loading..." : "Generate messages"}
          </Button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-4 gap-4 mb-2">
            {allAvatars.map((avatar, index) => (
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
            <button
              className="group w-full h-auto aspect-square cursor-pointer bg-sidebar-accent rounded-full hover:border flex justify-center items-center"
              onClick={() => fileInputRef.current?.click()}
            >
              <Image
                src="/icons/add.svg"
                width={28}
                height={28}
                className="opacity-65 group-hover:opacity-100"
                alt="Upload"
              />
            </button>
            <Input
              ref={fileInputRef}
              id="file-upload"
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>
          <Select
            value={selectedNameIndex?.toString() ?? ""}
            onValueChange={(value) => setSelectedNameIndex(Number(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Name" />
            </SelectTrigger>
            <SelectContent>
              {recipients.map((recipient, index) => (
                <SelectItem key={index} value={index.toString()}>
                  {recipient.meaning}&nbsp;&nbsp;({recipient.label})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="h-full flex items-center justify-center">
        <div className="h-full aspect-[1080/1920] overflow-y-auto bg-whatsapp px-3 font-sans">
          {messages.map((message: any, index: number) => (
            <Message
              variant="sm"
              key={index}
              role={message.role}
              content={message.textMultiline}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
