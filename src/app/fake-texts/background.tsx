"use client"

import VideoCard, { Video } from "./VideoCard"

interface BackgroundProps {
  gameplays: Video[]
  selectedVideoIndex: number
  handleVideoSelect: (index: number) => void
}

export default function Background({ gameplays, selectedVideoIndex, handleVideoSelect } : BackgroundProps) {

  return (
    <div className="p-4 grid grid-cols-5 gap-4">
      {gameplays.map((v, i) => (
        <VideoCard
          key={i} 
          video={v} 
          isSelected={selectedVideoIndex === i}
          onSelect={() => handleVideoSelect(i)}
        />
      ))}
    </div>
  )
}
