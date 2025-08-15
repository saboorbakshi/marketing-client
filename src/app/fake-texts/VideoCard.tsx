"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export type Video = {
  src: string
  thumbnailSrc: string
}

interface VideoCardProps {
  video: Video
  isSelected: boolean
  onSelect: () => void
}

export default function VideoCard({ video, isSelected = false, onSelect }: VideoCardProps) {
  const [hovering, setHovering] = useState(false)
  const vidRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const vid = vidRef.current
    if (!vid) return
    if (hovering) {
      vid.play().catch(() => {})
    } else {
      vid.pause()
      vid.currentTime = 0
    }
  }, [hovering])

  return (
    <div
      className={`border-2 relative w-full overflow-hidden cursor-pointer ${isSelected ? "border-blue-500" : "border-transparent"}`}
      style={{ aspectRatio: "1080/1920" }}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onClick={onSelect}
    >
      {/* Thumbnail (always visible underneath) */}
      <Image
        src={video.thumbnailSrc}
        alt="Video thumbnail"
        fill
        className="object-cover"
      />

      {/* Video overlay */}
      <video
        ref={vidRef}
        src={video.src}
        muted
        loop
        playsInline
        preload="none"
        poster={video.thumbnailSrc}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${hovering ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  )
}
