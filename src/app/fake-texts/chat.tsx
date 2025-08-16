"use client"

import { useRef, useState, useEffect, useMemo } from "react"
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
import { MESSAGES } from "@/data/messages"
import { avatars } from "@/constants/avatars"
import { Message } from "@/src/remotion/Composition/Message"
import { recipients } from "@/constants/recipients"
import { formatMessagesAndCountLines } from "@/lib/helpers"
import { MAX_CHARS_PER_LINE } from "@/constants/videoConfig"
import { useMessages } from "@/hooks/useMessages"

export function Chat({
  selectedAvatarSrc,
  onSelectAvatarSrc,
  setSelectedRecipientIndex
}: {
  selectedAvatarSrc: string
  onSelectAvatarSrc: (src: string) => void
  selectedRecipientIndex: number
  setSelectedRecipientIndex: (index: number) => void
}) {
  const [lines, setLines] = useState<number>()
  const [style, setStyle] = useState<string>()
  const [uploadedAvatars, setUploadedAvatars] = useState<string[]>([])
  const { isFetching, refetch } = useMessages({
    sentiment: style,
    numOfLines: lines
  })

  const fileInputRef = useRef<HTMLInputElement>(null)

  const formattedMessages = useMemo(() => {
    return formatMessagesAndCountLines(MESSAGES, MAX_CHARS_PER_LINE)
  }, [MESSAGES])

  const handleGenerate = async () => {
    const result = await refetch()
    console.log(result.data)
  }

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (files.length === 0) return

    const urls = files.map((f) => URL.createObjectURL(f))
    setUploadedAvatars((prev) => [...prev, ...urls])
    onSelectAvatarSrc(urls[urls.length - 1])
  }

  useEffect(() => {
    return () => {
      uploadedAvatars.forEach((u) => URL.revokeObjectURL(u))
    }
  }, [uploadedAvatars])

  const allAvatars = [...avatars, ...uploadedAvatars.map((src) => ({ src }))]

  return (
    <div className="h-full grid grid-cols-2 p-8 gap-4">
      <div className="w-full flex flex-col gap-4 justify-between">
        <div className="flex flex-col gap-4">
          <div className="text-xl mb-1">Recipient</div>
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
                onClick={() => onSelectAvatarSrc(avatar.src)}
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
          <Select onValueChange={(value) => setSelectedRecipientIndex(Number(value))}>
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

        <div className="flex flex-col gap-4">
          <div className="text-xl">Content</div>
          <Select onValueChange={(value) => setStyle(value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sentiment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Funny" className="flex items-center gap-2">
                😂 <span>Funny</span>
              </SelectItem>
              <SelectItem value="Normal" className="flex items-center gap-2">
                😍 <span>Normal</span>
              </SelectItem>
              <SelectItem value="Spicy" className="flex items-center gap-2">
                🌶️ <span>Spicy</span>
              </SelectItem>
            </SelectContent>
          </Select>
          <Input
            placeholder="Number of messages (8-30)"
            type="number"
            value={lines ?? ""}
            onChange={(e) =>
              setLines(e.target.value === "" ? undefined : Number(e.target.value))
            }
            min={8}
            max={30}
          />
          <Button onClick={handleGenerate} className="w-full" disabled={isFetching}>
            {isFetching ? "Loading..." : "Generate"}
          </Button>
        </div>
      </div>

      <div className="h-full flex items-center justify-center">
        <div className="h-full aspect-[1080/1920] overflow-y-auto bg-whatsapp px-3 font-sans">
          {formattedMessages.map((message, index) => (
            <Message variant="sm" key={index} role={message.role} content={message.content} />
          ))}
        </div>
      </div>
    </div>
  )
}
