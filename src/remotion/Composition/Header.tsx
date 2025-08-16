import { Img } from "remotion"

const Icon: React.FC<{ src: string; size?: number; rounded?: boolean }> = ({
  src,
  size = 56,
  rounded = false
}) => {
  return (
    <Img
      src={src}
      className={rounded ? "rounded-full" : ""}
      style={{ width: size, height: size }}
    />
  )
}

export const Header: React.FC<{ recipientName: string; avatarSrc: string }> = ({
  recipientName,
  avatarSrc
}) => {
  return (
    <div className="w-full flex justify-between items-center px-4 py-6 bg-[#212121]">
      <div className="flex items-center gap-4">
        <Icon src="/icons/chevron-left.svg" />
        <Icon src={avatarSrc} size={72} rounded />
        <div className="text-4xl text-white font-medium">{recipientName}</div>
      </div>

      <div className="flex items-center gap-10">
        <Icon src="/icons/video.svg" />
        <Icon src="/icons/phone.svg" />
      </div>
    </div>
  )
}
