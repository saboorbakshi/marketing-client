import { PLAYBACK_RATES } from "@/constants/videoConfig"
import { cn } from "@/lib/utils"

export default function PlaybackRateSelector({
  playbackRates = PLAYBACK_RATES,
  selectedPlaybackRate,
  onSelect
}: {
  playbackRates?: number[]
  selectedPlaybackRate: number
  onSelect: (playbackRate: number) => void
}) {
  return (
    <div className="flex w-full gap-4">
      {playbackRates.map((playbackRate) => (
        <div
          key={playbackRate}
          onClick={() => onSelect(playbackRate)}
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
  )
}
