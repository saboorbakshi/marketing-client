import { cn } from "@/lib/utils"
import { sentiments as DEFAULT_SENTIMENTS } from "@/constants/sentiments"

export default function SentimentSelector({
  sentiments = DEFAULT_SENTIMENTS,
  selectedSentimentIndex,
  onSelect
}: {
  sentiments?: { emoji: string; label: string }[]
  selectedSentimentIndex: number
  onSelect: (index: number) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {sentiments.map((sentiment, index) => (
        <div
          key={index}
          onClick={() => onSelect(index)}
          className={cn(
            "flex-1 bg-transparent border h-12 flex justify-center items-center cursor-pointer text-sm",
            selectedSentimentIndex === index
              ? "border-black text-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          {sentiment.emoji}&nbsp;&nbsp;{sentiment.label}
        </div>
      ))}
    </div>
  )
}
