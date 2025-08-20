import { Img, staticFile } from "remotion"

const ICON_SIZE = 56
const AVATAR_SIZE = 72

const Icon: React.FC<{ src: string }> = ({ src }) => {
  return <Img src={staticFile(src)} style={{ width: ICON_SIZE, height: ICON_SIZE }} />
}

export const Header: React.FC<{ recipientName: string; avatarSrc: string }> = ({
  recipientName,
  avatarSrc
}) => {
  return (
    <div className="w-full flex justify-between items-center px-4 py-6 bg-[#212121]">
      <div className="flex items-center gap-4">
        <Icon src="/icons/chevron-left.svg" />
        <Img
          src={staticFile(avatarSrc)}
          style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
          className="rounded-full"
        />
        <div className="text-4xl text-white font-medium">{recipientName}</div>
      </div>

      <div className="flex items-center gap-10">
        <Icon src="/icons/video.svg" />
        <Icon src="/icons/phone.svg" />
      </div>
    </div>
  )
}
