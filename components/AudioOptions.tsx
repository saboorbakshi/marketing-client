import { AudioOption } from "./AudioOption"

type AudioOptionsProps = {
  title: string
  voices: { label: string; src: string }[]
  selectedVoiceIndex: number | null
  onSelectVoiceIndex: (voiceIndex: number | null) => void
}

export function AudioOptions({
  title,
  voices,
  selectedVoiceIndex,
  onSelectVoiceIndex
}: AudioOptionsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-xl">{title}</div>
      <div className="grid grid-cols-2 gap-4">
        {voices.map((voice, index) => (
          <AudioOption
            key={voice.label}
            label={voice.label}
            audioSrc={voice.src}
            isSelected={selectedVoiceIndex === index}
            onClick={() => onSelectVoiceIndex(selectedVoiceIndex === index ? null : index)}
          />
        ))}
      </div>
    </div>
  )
}
