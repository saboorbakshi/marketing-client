"use client"

import { Player, RenderPlayPauseButton, RenderMuteButton } from "@remotion/player"
import { Main } from "../src/remotion/Composition/Main"
import { VIDEO_WIDTH, VIDEO_HEIGHT, FPS } from "../constants/videoConfig"
import { ScheduledMessage } from "../src/remotion/Composition/ScheduledMessageList"
import { useCallback } from "react"
import Image from "next/image"

interface RemotionPlayerProps {
  inputProps: {
    scheduledGroups: ScheduledMessage[][]
    sequenceDurationsInFrames: number[]
    selectedVideoIndex: number
    selectedAvatarSrc: string
    selectedNameIndex: number
  }
  durationInFrames: number
}

export const RemotionPlayer: React.FC<RemotionPlayerProps> = ({
  inputProps,
  durationInFrames
}) => {
  const renderPlayPauseButton: RenderPlayPauseButton = useCallback(
    ({ playing, isBuffering }) => {
      if (playing && isBuffering) {
        return <Image src="/icons/pause.svg" alt="check" width={24} height={24} />
      }
      if (playing) {
        return <Image src="/icons/pause-white.svg" alt="check" width={24} height={24} />
      }
      return <Image src="/icons/play-white.svg" alt="check" width={24} height={24} />
    },
    []
  )

  const renderMuteButton: RenderMuteButton = useCallback(({ muted, volume }) => {
    const isMutedOrVolumeZero = muted || volume === 0
    if (isMutedOrVolumeZero) {
      return <Image src="/icons/volume-off.svg" alt="check" width={24} height={24} />
    }

    return <Image src="/icons/volume-on.svg" alt="check" width={24} height={24} />
  }, [])

  return (
    <Player
      component={Main}
      inputProps={inputProps}
      durationInFrames={durationInFrames}
      compositionWidth={VIDEO_WIDTH}
      compositionHeight={VIDEO_HEIGHT}
      fps={FPS}
      controls
      showVolumeControls
      renderPlayPauseButton={renderPlayPauseButton}
      renderMuteButton={renderMuteButton}
      style={{
        width: "100%"
      }}
    />
  )
}
