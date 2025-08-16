"use client"

import { Player } from "@remotion/player"
import { Main } from "../src/remotion/Composition/Main"
import { VIDEO_WIDTH, VIDEO_HEIGHT, FPS } from "../constants/videoConfig"
import { ScheduledMessage } from "../src/remotion/Composition/MessageList"

interface RemotionPlayerProps {
  inputProps: {
    scheduledGroups: ScheduledMessage[][]
    sequenceDurationsInFrames: number[]
    selectedVideoIndex: number
    selectedAvatarSrc: string
    selectedRecipientIndex: number
  }
  durationInFrames: number
}

export const RemotionPlayer: React.FC<RemotionPlayerProps> = ({
  inputProps,
  durationInFrames
}) => {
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
      style={{
        width: "100%"
      }}
    />
  )
}
