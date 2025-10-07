"use client"

import { Player, RenderPlayPauseButton, RenderMuteButton } from "@remotion/player"
import { Main } from "../src/remotion/Composition/Main"
import { VIDEO_WIDTH, VIDEO_HEIGHT, FPS } from "../constants/videoConfig"
import { useCallback } from "react"
import Image from "next/image"
import { Callout, ScheduledMessage } from "@/types"

const ICON_SIZE = 24

interface RemotionPlayerProps {
  inputProps: {
    callout: Callout | null
    preCalloutGroups: ScheduledMessage[][]
    postCalloutGroups: ScheduledMessage[][]
    preCalloutDurations: number[]
    postCalloutDurations: number[]
    selectedPlaybackRate: number
    selectedVideoIndex: number
    selectedAvatarSrc: string
    selectedNameIndex: number
    isDynamic: boolean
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
        return <Image src="/icons/pause.svg" alt="check" width={ICON_SIZE} height={ICON_SIZE} />
      }
      if (playing) {
        return (
          <Image
            src="/icons/pause-white.svg"
            alt="check"
            width={ICON_SIZE}
            height={ICON_SIZE}
          />
        )
      }
      return (
        <Image src="/icons/play-white.svg" alt="check" width={ICON_SIZE} height={ICON_SIZE} />
      )
    },
    []
  )

  const renderMuteButton: RenderMuteButton = useCallback(({ muted, volume }) => {
    const isMutedOrVolumeZero = muted || volume === 0
    if (isMutedOrVolumeZero) {
      return (
        <Image src="/icons/volume-off.svg" alt="check" width={ICON_SIZE} height={ICON_SIZE} />
      )
    }

    return <Image src="/icons/volume-on.svg" alt="check" width={ICON_SIZE} height={ICON_SIZE} />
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
      acknowledgeRemotionLicense
    />
  )
}
