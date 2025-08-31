import { MAX_CHARS_PER_LINE, MAX_LINES_PER_SCENE } from "../constants/videoConfig"
import { MessageRole } from "@/hooks/useMessages"
import { FPS } from "../constants/videoConfig"
import { ScheduledMessage } from "@/src/remotion/Composition/ScheduledMessageList"
import emojiRegex from "emoji-regex"
import { CalloutPlacement } from "@/src/app/fake-texts/page"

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
  }[],
  highlightIndex: number,
  calloutDurationInFrames: number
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
  const messageGroups = groups.map((group) =>
    group.map((i) => {
      const { numLines, ...msg } = wrappedMessages[i]
      return msg
    })
  )

  // Step 3: callout placement
  const flatIndex = highlightIndex
  const preSplitGroupIndex = groups.findIndex((group) => group.includes(flatIndex))
  const indexInGroup = groups[preSplitGroupIndex].indexOf(flatIndex)
  const targetGroup = messageGroups[preSplitGroupIndex]
  const preCalloutGroup = targetGroup.slice(0, indexInGroup)
  const postCalloutGroup = [...targetGroup]
  const splitMessageGroups = [
    ...messageGroups.slice(0, preSplitGroupIndex),
    ...(preCalloutGroup.length ? [preCalloutGroup] : []),
    postCalloutGroup,
    ...messageGroups.slice(preSplitGroupIndex + 1)
  ]
  const postSplitGroupIndex = indexInGroup === 0 ? preSplitGroupIndex : preSplitGroupIndex + 1

  // Step 4: schedule messages using durations, returns start frames
  const scheduledGroups = splitMessageGroups.map((group, gi) => {
    const startFrames = accumulateOffsets(group.map((msg) => msg.durationInFrames))
    // For post-callout group, zero out start frames up to and including the flatIndex message
    if (gi === postSplitGroupIndex && indexInGroup !== 0) {
      return group.map((msg, i) => ({
        ...msg,
        durationInFrames: i < indexInGroup ? 0 : msg.durationInFrames,
        startFrame: i < indexInGroup ? 0 : startFrames[i] - startFrames[indexInGroup]
      }))
    }
    return group.map((msg, i) => ({
      ...msg,
      startFrame: startFrames[i]
    }))
  })

  // Step 5: durations per scene
  const sequenceDurationsInFrames = scheduledGroups.map((group) =>
    group.reduce((sum, msg) => sum + msg.durationInFrames, 0)
  )

  // Step 6: total frames
  const totalFrames =
    sequenceDurationsInFrames.reduce((a, b) => a + b, 0) + calloutDurationInFrames

  return {
    scheduledGroups,
    sequenceDurationsInFrames,
    totalFrames,
    calloutPlacement: { groupIndex: postSplitGroupIndex, indexInGroup }
  }
}

export function rescheduleGroupsByPlaybackRate(
  scheduledGroups: ScheduledMessage[][],
  calloutPlacement: CalloutPlacement,
  calloutDurationInFrames: number,
  audioDurationsMs: number[],
  playbackRate: number
) {
  console.log("scheduledGroups", scheduledGroups)
  console.log("calloutPlacement", calloutPlacement)
  console.log("calloutDurationInFrames", calloutDurationInFrames)
  console.log("playbackRate", playbackRate)
  console.log("audioDurationsMs", audioDurationsMs)

  const groupIndex = calloutPlacement.groupIndex
  const indexInGroup = calloutPlacement.indexInGroup

  let audioIndex = 0
  const rescheduledGroups = scheduledGroups.map((group, gi) => {
    const durations = group.map((msg) => {
      if (msg.durationInFrames === 0) return 0
      const durationMs = audioDurationsMs[audioIndex++]
      return toDurationInFrames(durationMs, playbackRate)
    })
    const startFrames = accumulateOffsets(durations)

    if (gi === groupIndex && indexInGroup !== 0) {
      return group.map((msg, i) => ({
        ...msg,
        durationInFrames: i < indexInGroup ? 0 : durations[i],
        startFrame: i < indexInGroup ? 0 : startFrames[i] - startFrames[indexInGroup]
      }))
    }
    return group.map((msg, i) => ({
      ...msg,
      durationInFrames: durations[i],
      startFrame: startFrames[i]
    }))
  })

  const sequenceDurationsInFrames = rescheduledGroups.map((group) =>
    group.reduce((sum, msg) => sum + msg.durationInFrames, 0)
  )

  const totalFrames =
    sequenceDurationsInFrames.reduce((a, b) => a + b, 0) + calloutDurationInFrames

  console.log("totalFrames", totalFrames)
  console.log("sequenceDurationsInFrames", sequenceDurationsInFrames)
  console.log("rescheduledGroups", rescheduledGroups)

  return { rescheduledGroups, sequenceDurationsInFrames, totalFrames }
}
