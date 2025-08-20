import { MAX_CHARS_PER_LINE, MAX_LINES_PER_SCENE, FPS } from "../constants/videoConfig"
import { MessageRole } from "@/hooks/useMessages"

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

function scheduleByDuration(durations: number[], fps: number): number[] {
  let elapsedFrames = 0
  return durations.map((duration) => {
    const startFrame = elapsedFrames
    elapsedFrames += Math.round(duration * fps)
    return startFrame
  })
}

export function computePlayerParameters(
  messages: {
    role: MessageRole
    text: string
    durationInSec: number
  }[]
) {
  // Step 1: split message texts into lines
  const formattedMessages = messages.map((msg) => {
    const { text, numLines } = splitTextByLength(msg.text, MAX_CHARS_PER_LINE)
    return { role: msg.role, text, durationInSec: msg.durationInSec, numLines }
  })

  // Step 2: group by line counts, returns indices, map groups of indices to messages
  const groups = groupByCount(
    formattedMessages.map((msg) => msg.numLines),
    MAX_LINES_PER_SCENE
  )
  const groupedMessages = groups.map((group) =>
    group.map((i) => {
      const { role, text, durationInSec } = formattedMessages[i]
      return { role, text, durationInSec }
    })
  )

  // Step 3: schedule messages using durations, returns start frames
  const scheduledGroups = groupedMessages.map((group) => {
    const startFrames = scheduleByDuration(
      group.map((msg) => msg.durationInSec),
      FPS
    )
    return group.map((msg, i) => ({
      role: msg.role,
      text: msg.text,
      startFrame: startFrames[i]
    }))
  })

  // Step 4: durations per scene
  const sequenceDurationsInFrames = groupedMessages.map((group) =>
    group.reduce((sum, msg) => sum + Math.round(msg.durationInSec * FPS), 0)
  )

  // Step 5: total frames
  const totalFrames = sequenceDurationsInFrames.reduce((a, b) => a + b, 0)

  return { scheduledGroups, sequenceDurationsInFrames, totalFrames }
}
