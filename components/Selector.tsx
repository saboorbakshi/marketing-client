import { cn } from "@/lib/utils"

type SelectorProps<T> = {
  options: T[]
  getLabel: (option: T) => string
  selected: T
  onSelect: (option: T) => void
  className?: string
}

export default function Selector<T>({
  options,
  getLabel,
  selected,
  onSelect,
  className
}: SelectorProps<T>) {
  return (
    <div className={cn("grid grid-cols-2 gap-4", className)}>
      {options.map((option, index) => (
        <div
          key={index}
          onClick={() => onSelect(option)}
          className={cn(
            "flex-1 bg-transparent border h-12 flex justify-center items-center cursor-pointer text-sm",
            option === selected
              ? "border-black text-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          {getLabel(option)}
        </div>
      ))}
    </div>
  )
}
