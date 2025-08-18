import { ScheduledMessage } from "../src/remotion/Composition/MessageList"
import { MAX_CHARS_PER_LINE, MAX_LINES_PER_SCENE, FPS } from "../constants/videoConfig"
import { MessageDetails } from "../data/messages"

export function breakTextIntoLines(
  content: string, 
  maxLength: number
) : { 
  content: string;
  numOfLines: number 
} {
  const words = content.split(" ")
  let currentLine = ""
  const lines: string[] = []

  for (const word of words) {
    if ((currentLine + word).length > maxLength) {
      lines.push(currentLine.trim());
      currentLine = word + " "
    } else {
      currentLine += word + " "
    }
  }

  if (currentLine.trim().length > 0) {
    lines.push(currentLine.trim())
  }

  return {
    content: lines.join("\n"),
    numOfLines: lines.length,
  }
}

export function formatMessagesAndCountLines(messages: MessageDetails[], maxLength: number) {
  return messages.map((msg) => {
    const words = msg.content.split(" ")
    let currentLine = ""
    const lines: string[] = []

    for (const word of words) {
      if ((currentLine + word).length > maxLength) {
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
      ...msg,
      content: lines.join("\n"),
      numOfLines: lines.length
    }
  })
}

export function groupMessages<T extends MessageDetails & { numOfLines: number }>(
  messages: T[],
  maxLinesPerScene: number
): MessageDetails[][] {
  const grouped: MessageDetails[][] = []
  let current: MessageDetails[] = []
  let lineSum = 0

  for (const msg of messages) {
    const lines = msg.numOfLines
    if (lineSum + lines > maxLinesPerScene) {
      if (current.length) grouped.push(current)
      current = [msg]
      lineSum = lines
    } else {
      current.push(msg)
      lineSum += lines
    }
  }
  if (current.length) grouped.push(current)
  return grouped
}

export function scheduleMessages(messages: MessageDetails[], fps: number): ScheduledMessage[] {
  let elapsedFrames = 0
  return messages.map((msg) => {
    const durationInFrames = Math.round(fps * msg.durationInSec)
    const startFrame = elapsedFrames
    elapsedFrames += durationInFrames
    return { role: msg.role, content: msg.content, startFrame }
  })
}

export function computeInputParameters(messages: MessageDetails[]) {
  const formattedMessages = formatMessagesAndCountLines(messages, MAX_CHARS_PER_LINE)
  const groupedMessages = groupMessages(formattedMessages, MAX_LINES_PER_SCENE)
  const scheduledGroups = groupedMessages.map((group) => scheduleMessages(group, FPS))
  const sequenceDurationsInFrames = groupedMessages.map((group) =>
    group.reduce((sum, msg) => sum + Math.round(msg.durationInSec * FPS), 0)
  )
  const totalFrames = sequenceDurationsInFrames.reduce((sum, frameCount) => sum + frameCount, 0)

  return { scheduledGroups, sequenceDurationsInFrames, totalFrames }
}
