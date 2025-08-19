import { cn } from "@/lib/utils"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

const IMG_SIZE = 20

type AudioOptionProps = {
  label: string
  isSelected: boolean
  onClick: () => void
  audioSrc: string
}

export function AudioOption({ label, isSelected, onClick, audioSrc }: AudioOptionProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!audioSrc) return
    const audio = new Audio(audioSrc)
    audioRef.current = audio
    const handleEnded = () => setIsPlaying(false)
    audio.addEventListener("ended", handleEnded)
    return () => {
      audio.pause()
      audio.removeEventListener("ended", handleEnded)
      audioRef.current = null
    }
  }, [audioSrc])

  const handleIconClick: React.MouseEventHandler<HTMLButtonElement> = async (e) => {
    e.stopPropagation()
    if (!audioSrc) {
      setIsPlaying((p) => !p)
      return
    }
    const audio = audioRef.current
    if (!audio) return
    try {
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        await audio.play()
        setIsPlaying(true)
      }
    } catch {
      setIsPlaying(false)
    }
  }

  const base = isPlaying ? "pause" : "play"

  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-transparent border p-3 flex justify-between items-center cursor-pointer transition-colors",
        isSelected
          ? "border-black text-foreground"
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      )}
    >
      <div>{label}</div>

      <button
        type="button"
        onClick={handleIconClick}
        className={cn(
          "group h-8 w-8 rounded-full border border-sidebar-border flex items-center justify-center cursor-pointer transition-colors",
          "hover:bg-black hover:border-black"
        )}
      >
        <Image
          src={`/icons/${base}-black.svg`}
          alt={base}
          width={IMG_SIZE}
          height={IMG_SIZE}
          className="block group-hover:hidden"
        />
        <Image
          src={`/icons/${base}-white.svg`}
          alt={base}
          width={IMG_SIZE}
          height={IMG_SIZE}
          className="hidden group-hover:block"
        />
      </button>
    </div>
  )
}
