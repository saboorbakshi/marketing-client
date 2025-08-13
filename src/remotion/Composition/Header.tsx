import { staticFile, Img } from "remotion"

const Icon: React.FC<{ src: string; size?: number; rounded?: boolean }> = ({
  src,
  size = 56,
  rounded = false
}) => {
  return (
    <Img
      src={staticFile(src)}
      className={rounded ? "rounded-full" : ""}
      style={{ width: size, height: size }}
    />
  )
}

export const Header: React.FC = () => {
  return (
    <div className="w-full flex justify-between items-center p-4 bg-[#212121] rounded-t-3xl">
      <div className="flex items-center gap-4">
        <Icon src="/icons/chevron-left.svg" />
        <Icon src="/wife.jpg" size={72} rounded />
        <div className="text-4xl text-white font-medium">My Wife</div>
      </div>

      <div className="flex items-center gap-10">
        <Icon src="/icons/video.svg" />
        <Icon src="/icons/phone.svg" />
      </div>
    </div>
  )
}
