import { Img, staticFile } from "remotion"
import { loadFont } from "@remotion/fonts"
import { MessageRole } from "@/hooks/useMessages"
import { Message } from "./Message"

const ICON_SIZE = 44
const LOGO_SIZE = 80
const SF_ARABIC_ROUNDED = "SF-Arabic-Rounded"

loadFont({
  family: SF_ARABIC_ROUNDED,
  url: staticFile("/fonts/SF-Arabic-Rounded.ttf"),
  weight: "normal"
})

const Icon: React.FC<{ src: string }> = ({ src }) => {
  return (
    <div
      style={{ width: LOGO_SIZE, height: LOGO_SIZE }}
      className="flex items-center justify-center bg-[#F2F2F2] rounded-full"
    >
      <Img src={staticFile(src)} style={{ width: ICON_SIZE, height: ICON_SIZE }} />
    </div>
  )
}

export const AppScreen = ({
  text,
  messages,
  sentimentEmoji
}: {
  text: string
  messages: {
    role: MessageRole
    text: string
    isOnlyEmojis: boolean
    hasTail: boolean
  }[]
  sentimentEmoji: string
}) => {
  return (
    <div
      style={{ fontFamily: SF_ARABIC_ROUNDED }}
      className="w-full flex flex-col gap-8 p-12 bg-white"
    >
      <div className="flex items-center justify-between">
        <Icon src="/icons/app-chevron-right.svg" />
        <Img
          src={staticFile("/logo.svg")}
          style={{ width: LOGO_SIZE, height: LOGO_SIZE }}
        ></Img>
        <Icon src="/icons/app-add.svg" />
      </div>
      <div className="w-full bg-whatsapp rounded-[48px] mb-6 p-6">
        {messages.map((message, i) => (
          <Message
            key={i}
            variant="md"
            role={message.role}
            text={message.text}
            isOnlyEmojis={message.isOnlyEmojis}
            hasTail={message.hasTail}
          />
        ))}
      </div>
      <div className="flex justify-between gap-8">
        <div className="flex gap-8">
          <div className="border-2 border-[#EBEBEB] rounded-full text-4xl p-4 h-fit">
            {sentimentEmoji}
          </div>
          <div className="text-[#222222] text-4xl">{text}</div>
        </div>
        <Img src={staticFile("/icons/app-copy.svg")} style={{ width: 56, height: 56 }} />
      </div>
    </div>
  )
}
