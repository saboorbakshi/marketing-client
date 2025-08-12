import { MessageProps, MessageRole } from "./Message"

export type MessageDetails = MessageProps & {
  durationInSec: number
}

export const MESSAGES: MessageDetails[] = [
  { role: MessageRole.Send, content: "1", durationInSec: 1 },
  { role: MessageRole.Send, content: "2", durationInSec: 1 },
  { role: MessageRole.Receive, content: "3", durationInSec: 1 },
  { role: MessageRole.Send, content: "4", durationInSec: 1 },
  { role: MessageRole.Receive, content: "5", durationInSec: 1 },
  { role: MessageRole.Send, content: "6", durationInSec: 1 },
  { role: MessageRole.Receive, content: "7", durationInSec: 1 },
  { role: MessageRole.Send, content: "8", durationInSec: 1 },
  { role: MessageRole.Send, content: "9", durationInSec: 1 },
  { role: MessageRole.Receive, content: "10", durationInSec: 1 },
  { role: MessageRole.Send, content: "11", durationInSec: 1 },
  { role: MessageRole.Receive, content: "12", durationInSec: 1 },
  { role: MessageRole.Send, content: "13", durationInSec: 1 },
  { role: MessageRole.Receive, content: "14", durationInSec: 1 },
  { role: MessageRole.Send, content: "15", durationInSec: 1 },
  { role: MessageRole.Send, content: "16", durationInSec: 1 },
  { role: MessageRole.Receive, content: "17", durationInSec: 1 },
  { role: MessageRole.Send, content: "18", durationInSec: 1 },
  { role: MessageRole.Receive, content: "19", durationInSec: 1 },
  { role: MessageRole.Send, content: "20", durationInSec: 1 },
  { role: MessageRole.Receive, content: "21", durationInSec: 1 },
  { role: MessageRole.Send, content: "22", durationInSec: 1 },
  { role: MessageRole.Send, content: "23", durationInSec: 1 },
  { role: MessageRole.Receive, content: "24", durationInSec: 1 },
  { role: MessageRole.Send, content: "25", durationInSec: 1 },
  { role: MessageRole.Receive, content: "26", durationInSec: 1 },
  { role: MessageRole.Send, content: "27", durationInSec: 1 },
  { role: MessageRole.Receive, content: "28", durationInSec: 1 },
  { role: MessageRole.Receive, content: "29", durationInSec: 1 },
  { role: MessageRole.Send, content: "30", durationInSec: 1 }
]
