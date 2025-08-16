"use client"

import VideoCard, { Video } from "../../../components/VideoCard"

interface BackgroundProps {
  gameplays: Video[]
  selectedVideoIndex: number
  handleVideoSelect: (index: number) => void
}

export default function Background({
  gameplays,
  selectedVideoIndex,
  handleVideoSelect
}: BackgroundProps) {
  return (
    <div className="p-8 grid grid-cols-5 gap-4">
      {gameplays.map((video, index) => (
        <VideoCard
          key={index}
          video={video}
          isSelected={selectedVideoIndex === index}
          onSelect={() => handleVideoSelect(index)}
        />
      ))}
    </div>
  )
}
