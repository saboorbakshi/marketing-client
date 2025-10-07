import "../../styles/globals.css"
import { Composition, type CalculateMetadataFunction } from "remotion"
import { Main } from "./Composition/Main"
import { useMemo } from "react"
import { computePlayerParameters, splitByIndex } from "../../lib/helpers"
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT, PLAYBACK_RATES } from "../../constants/videoConfig"
import { avatars } from "../../constants/avatars"
import { MessageRole } from "../../hooks/useMessages"
import { sentiments } from "@/constants/sentiments"
import { CALLOUT_MSG_COUNT } from "@/constants/calloutConfig"
import { toDurationInFrames } from "../../lib/helpers"

const defaultHighlightIndex = 16
const defaultVideoIndex = 0
const defaultAvatarSrc = avatars[0].src
const defaultNameIndex = 0
const defaultPlaybackRate = PLAYBACK_RATES[0]
const defaultMessages = Array.from({ length: 30 }, (_, i) => ({
  role: i % 2 === 0 ? MessageRole.Sender : MessageRole.Receiver,
  text: i.toString(),
  audioUrl: "https://ccsqnztmzifpziwjlijp.supabase.co/storage/v1/object/public/audio-cache/05bdf0aa8c45439f8afc84687f86d2a6/2.mp3",
  durationInFrames: 128,
  hasTail: true,
  isOnlyEmojis: false
}))

const defaultCallout = {
  text: "مرحبًا بكم في العالم",
  messages: defaultMessages
    .slice(Math.max(0, defaultHighlightIndex - CALLOUT_MSG_COUNT), defaultHighlightIndex)
    // eslint-disable-next-line
    .map((message: any) => ({
      role: message.role,
      text: message.text,
      isOnlyEmojis: message.isOnlyEmojis,
      hasTail: message.hasTail
    })),
  sentimentEmoji: sentiments[0].emoji,
  audioUrl:
    "https://ccsqnztmzifpziwjlijp.supabase.co/storage/v1/object/public/audio-cache/05bdf0aa8c45439f8afc84687f86d2a6/2.mp3",
  durationInFrames: 60
}

// eslint-disable-next-line
const calculateMetadata: CalculateMetadataFunction<any> = async ({ props }) => {
  // input props
  const messages = props?.messages ?? defaultMessages
  const highlightIndex = props?.highlightIndex ?? defaultHighlightIndex
  const playbackRate = props?.playbackRate ?? defaultPlaybackRate
  const videoIndex = props?.videoIndex ?? defaultVideoIndex
  const avatarSrc = props?.avatarSrc ?? defaultAvatarSrc
  const nameIndex = props?.nameIndex ?? defaultNameIndex
  const callout = props?.callout ?? defaultCallout
  const calloutDurationMs = props?.calloutDurationMs ?? 30
  const isDynamic = props?.isDynamic ?? true

  const calloutDurationInFrames = toDurationInFrames(calloutDurationMs, playbackRate)
  const { scheduledGroups, groupDurationsInFrames, totalFrames, calloutPlacement } =
    computePlayerParameters(messages, highlightIndex, calloutDurationInFrames)

  const { before: preCalloutGroups, after: postCalloutGroups } = splitByIndex(
    scheduledGroups,
    calloutPlacement.groupIndex
  )

  const { before: preCalloutDurations, after: postCalloutDurations } = splitByIndex(
    groupDurationsInFrames,
    calloutPlacement.groupIndex
  )

  return {
    durationInFrames: Math.max(1, totalFrames),
    fps: FPS,
    width: VIDEO_WIDTH,
    height: VIDEO_HEIGHT,
    props: {
      callout: callout,
      preCalloutGroups: preCalloutGroups,
      postCalloutGroups: postCalloutGroups,
      preCalloutDurations: preCalloutDurations,
      postCalloutDurations: postCalloutDurations,
      selectedPlaybackRate: playbackRate,
      selectedVideoIndex: videoIndex,
      selectedAvatarSrc: avatarSrc,
      selectedNameIndex: nameIndex,
      isDynamic: isDynamic
    }
  }
}

export const RemotionRoot: React.FC = () => {
  const { scheduledGroups, groupDurationsInFrames, totalFrames, calloutPlacement } = useMemo(
    () =>
      computePlayerParameters(
        defaultMessages,
        defaultHighlightIndex,
        defaultCallout.durationInFrames
      ),
    []
  )

  const { before: preCalloutGroups, after: postCalloutGroups } = splitByIndex(
    scheduledGroups,
    calloutPlacement.groupIndex
  )

  const { before: preCalloutDurations, after: postCalloutDurations } = splitByIndex(
    groupDurationsInFrames,
    calloutPlacement.groupIndex
  )

  return (
    <Composition
      id="Main"
      component={Main}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      fps={FPS}
      durationInFrames={totalFrames}
      defaultProps={{
        callout: defaultCallout,
        preCalloutGroups,
        postCalloutGroups,
        preCalloutDurations,
        postCalloutDurations,
        selectedPlaybackRate: defaultPlaybackRate,
        selectedVideoIndex: defaultVideoIndex,
        selectedAvatarSrc: defaultAvatarSrc,
        selectedNameIndex: defaultNameIndex,
        isDynamic: false
      }}
      calculateMetadata={calculateMetadata}
    />
  )
}
