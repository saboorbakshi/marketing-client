import { AudioOption } from "./AudioOption"

type AudioOptionsProps = {
  title: string
  voices: { label: string; src: string }[]
  selectedVoice: string | null
  onSelectVoice: (voice: string | null) => void
}

export function AudioOptions({
  title,
  voices,
  selectedVoice,
  onSelectVoice
}: AudioOptionsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-xl">{title}</div>
      <div className="grid grid-cols-2 gap-4">
        {voices.map((voice) => (
          <AudioOption
            key={voice.label}
            label={voice.label}
            audioSrc={voice.src}
            isSelected={selectedVoice === voice.label}
            onClick={() => onSelectVoice(voice.label === selectedVoice ? null : voice.label)}
          />
        ))}
      </div>
    </div>
  )
}
