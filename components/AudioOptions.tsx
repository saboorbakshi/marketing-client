import { AudioOption } from "./AudioOption"

type AudioOptionsProps = {
  title: string
  voices: { value: string; label: string; src: string }[]
  selectedVoiceIndex: number
  onSelectVoiceIndex: (voiceIndex: number) => void
}

export function AudioOptions({
  title,
  voices,
  selectedVoiceIndex,
  onSelectVoiceIndex
}: AudioOptionsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-lg">{title}</div>
      <div className="grid grid-cols-2 gap-4">
        {voices.map((voice, index) => (
          <AudioOption
            key={voice.value}
            label={voice.label}
            audioSrc={voice.src}
            isSelected={selectedVoiceIndex === index}
            onClick={() => onSelectVoiceIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}
