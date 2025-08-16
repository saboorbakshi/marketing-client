"use client"

import { useRef, useState } from "react"
import { Message } from "@/src/remotion/Composition/Message"
import { Header } from "@/src/remotion/Composition/Header"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { MESSAGES } from "@/data/messages"
import { useMessages } from "@/queries/useMessages"

export function Chat() {
  const [photoUrl, setPhotoUrl] = useState<string>('/thumbnails/minecraft-1.webp')
  const [name, setName] = useState<string | undefined>(undefined)
  const [lines, setLines] = useState<number | undefined>(undefined)
  const [style, setStyle] = useState<string | undefined>(undefined)
  const { data, isFetching, error, refetch } = useMessages("", "")

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPhotoUrl((old) => {
      if (old) URL.revokeObjectURL(old)
      return URL.createObjectURL(file)
    })
  }

  const handleGenerate = async () => {
    const result = await refetch()
    console.log(result.data)
  }

  return (
    <div className="grid grid-cols-2 p-8 gap-8">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-4">
          <img
            src={photoUrl}
            alt="Profile picture"
            className="w-full h-auto object-cover rounded-md border aspect-square"
          />
          <Button
            variant={"secondary"}
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer"
          >
            Upload profile picture
          </Button>
          <Input
            ref={fileInputRef}
            id="file-upload"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>

        <Input
          placeholder="Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          placeholder="Number of messages"
          type="number"
          value={lines ?? ""}
          onChange={(e) =>
            setLines(e.target.value === "" ? undefined : Number(e.target.value))
          }
          min={8}
          max={30}
        />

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

        <Button onClick={handleGenerate}>
          Generate
        </Button>
      </div>

      <div className="w-full aspect-[1080/1920] overflow-y-auto bg-gray-100">
        <Header />
        {MESSAGES.map((message, index) => (
          <Message key={index} role={message.role} content={message.content} />
        ))}
      </div>
    </div>
  )
}
