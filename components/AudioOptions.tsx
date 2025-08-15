import { AudioOption } from "./AudioOption"

type AudioOptionsProps = {
  title: string
  options: string[]
  selectedOption: string | null
  onSelectOption: (option: string | null) => void
}

export function AudioOptions({
  title,
  options,
  selectedOption,
  onSelectOption
}: AudioOptionsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-xl">{title}</div>
      <div className="grid grid-cols-2 gap-4">
        {options.map((option) => (
          <AudioOption
            key={option}
            label={option}
            isSelected={selectedOption === option}
            onClick={() => onSelectOption(option === selectedOption ? null : option)}
          />
        ))}
      </div>
    </div>
  )
}
