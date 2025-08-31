import { MessageRole } from "@/hooks/useMessages"

export type CalloutPlacement = {
  groupIndex: number
  indexInGroup: number
}

export type Callout = {
  text: string
  sentimentEmoji: string
  audioUrl: string
  durationInFrames: number
}

export type ScheduledMessage = {
  role: MessageRole
  text: string
  audioUrl: string
  durationInFrames: number
  startFrame: number
  isOnlyEmojis: boolean
  hasTail: boolean
}

export type ScheduledGroup = ScheduledMessage[]
