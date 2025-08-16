import { MessageProps, MessageRole } from "../src/remotion/Composition/Message"

export type MessageDetails = MessageProps & {
  durationInSec: number
}

export const MESSAGES: MessageDetails[] = [
  { role: MessageRole.Sender, content: "awrkwnrer", durationInSec: 1 },
  { role: MessageRole.Sender, content: "wrkwenrew", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "wer ewkrj ererwq", durationInSec: 1 },
  {
    role: MessageRole.Sender,
    content:
      "wrlwkrne erkenr ewrknwerke ewkrewhrk ewkr,ewhro kekrhke wkrhwer krhe ,wrekr wekrnr wekrh",
    durationInSec: 1
  },
  { role: MessageRole.Receiver, content: "5", durationInSec: 1 },
  { role: MessageRole.Sender, content: "6", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "7", durationInSec: 1 },
  { role: MessageRole.Sender, content: "8", durationInSec: 1 },
  { role: MessageRole.Sender, content: "9", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "10", durationInSec: 1 },
  { role: MessageRole.Sender, content: "11", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "12", durationInSec: 1 },
  { role: MessageRole.Sender, content: "13", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "14", durationInSec: 1 },
  { role: MessageRole.Sender, content: "15", durationInSec: 1 },
  { role: MessageRole.Sender, content: "16", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "17", durationInSec: 1 },
  { role: MessageRole.Sender, content: "18", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "19", durationInSec: 1 },
  { role: MessageRole.Sender, content: "20", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "21", durationInSec: 1 },
  { role: MessageRole.Sender, content: "22", durationInSec: 1 },
  { role: MessageRole.Sender, content: "23", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "24", durationInSec: 1 },
  { role: MessageRole.Sender, content: "25", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "26", durationInSec: 1 },
  { role: MessageRole.Sender, content: "27", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "28", durationInSec: 1 },
  { role: MessageRole.Receiver, content: "29", durationInSec: 1 },
  { role: MessageRole.Sender, content: "30", durationInSec: 1 }
]
