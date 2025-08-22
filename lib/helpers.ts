import { MAX_CHARS_PER_LINE, MAX_LINES_PER_SCENE } from "../constants/videoConfig"
import { MessageRole } from "@/hooks/useMessages"
import { FPS } from "../constants/videoConfig"
import { ScheduledMessage } from "@/src/remotion/Composition/ScheduledMessageList"
import emojiRegex from "emoji-regex"

export function toDurationInFrames(durationInMs: number, playbackRate: number = 1): number {
  return Math.ceil(((durationInMs / 1000) * FPS) / playbackRate)
}

export function computeTailFlags(roles: MessageRole[]): boolean[] {
  return roles.map((role, i) => (i < roles.length - 1 ? role !== roles[i + 1] : true))
}

export function isOnlyEmojis(text: string): boolean {
  const regex = emojiRegex()
  const trimmed = text.trim()
  const numMatches = trimmed.match(regex)?.length || 0
  const remaining = trimmed.replace(regex, "").replace(/\s+/g, "")
  return numMatches > 0 && numMatches <= 3 && remaining === ""
}

export function splitTextByLength(
  text: string,
  length: number
): {
  text: string
  numLines: number
} {
  const words = text.split(" ")
  let currentLine = ""
  const lines: string[] = []

  for (const word of words) {
    if ((currentLine + word).length > length) {
      lines.push(currentLine.trim())
      currentLine = word + " "
    } else {
      currentLine += word + " "
    }
  }

  if (currentLine.trim().length > 0) {
    lines.push(currentLine.trim())
  }

  return {
    text: lines.join("\n"),
    numLines: lines.length
  }
}

function groupByCount(counts: number[], maxCount: number): number[][] {
  const groups: number[][] = []
  let current: number[] = []
  let currCount = 0

  counts.forEach((count, i) => {
    if (currCount + count > maxCount) {
      if (current.length) groups.push(current)
      current = [i]
      currCount = count
    } else {
      current.push(i)
      currCount += count
    }
  })

  if (current.length) groups.push(current)
  return groups
}

function accumulateOffsets(durations: number[]): number[] {
  let elapsedFrames = 0
  return durations.map((duration) => {
    const startFrame = elapsedFrames
    elapsedFrames += duration
    return startFrame
  })
}

export function computePlayerParameters(
  messages: {
    role: MessageRole
    text: string
    audioUrl: string
    durationInFrames: number
    isOnlyEmojis: boolean
    hasTail: boolean
  }[]
) {
  // Step 1: split message texts into lines
  const wrappedMessages = messages.map((msg) => {
    const { text, numLines } = splitTextByLength(msg.text, MAX_CHARS_PER_LINE)
    return {
      ...msg,
      text,
      numLines
    }
  })

  // Step 2: group by line counts, returns indices, map groups of indices to messages
  const groups = groupByCount(
    wrappedMessages.map((msg) => msg.numLines),
    MAX_LINES_PER_SCENE
  )
  const groupedMessages = groups.map((group) =>
    group.map((i) => {
      const { numLines, ...msg } = wrappedMessages[i]
      return msg
    })
  )

  // Step 3: schedule messages using durations, returns start frames
  const scheduledGroups = groupedMessages.map((group) => {
    const startFrames = accumulateOffsets(group.map((msg) => msg.durationInFrames))
    return group.map((msg, i) => ({
      ...msg,
      startFrame: startFrames[i]
    }))
  })

  // Step 4: durations per scene
  const sequenceDurationsInFrames = groupedMessages.map((group) =>
    group.reduce((sum, msg) => sum + msg.durationInFrames, 0)
  )

  // Step 5: total frames
  const totalFrames = sequenceDurationsInFrames.reduce((a, b) => a + b, 0)

  return { scheduledGroups, sequenceDurationsInFrames, totalFrames }
}

export function rescheduleByPlaybackRate(
  scheduledGroups: ScheduledMessage[][],
  audioDurationsMs: number[],
  playbackRate: number
) {
  const rescheduledGroups = scheduledGroups.map((group, groupIndex) => {
    const durations = group.map((_, i) => {
      const durationMs = audioDurationsMs[groupIndex * group.length + i]
      return toDurationInFrames(durationMs, playbackRate)
    })
    const startFrames = accumulateOffsets(durations)
    return group.map((msg, i) => ({
      ...msg,
      durationInFrames: durations[i],
      startFrame: startFrames[i]
    }))
  })

  const sequenceDurationsInFrames = rescheduledGroups.map((group) =>
    group.reduce((sum, msg) => sum + msg.durationInFrames, 0)
  )

  const totalFrames = sequenceDurationsInFrames.reduce((a, b) => a + b, 0)

  return { rescheduledGroups, sequenceDurationsInFrames, totalFrames }
}
