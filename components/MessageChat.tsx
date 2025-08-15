import { Message } from "@/src/remotion/Composition/Message"
import { MessageProps } from "@/src/remotion/Composition/Message"

type MessageChatProps = {
  messages: MessageProps[]
}

export function MessageChat({ messages }: MessageChatProps) {
  return (
    <div className="w-full aspect-[1080/1920] overflow-y-auto bg-gray-100">
      {messages.map((message, index) => (
        <Message key={index} role={message.role} content={message.content} />
      ))}
    </div>
  )
}
