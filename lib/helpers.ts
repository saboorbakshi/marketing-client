import { ScheduledMessage } from "../src/remotion/Composition/MessageList"
import { MessageDetails } from "../data/messages"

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
