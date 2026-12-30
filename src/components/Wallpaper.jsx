import chatWallpaper from '../assets/figma/chat-wallpaper.jpg'

export function Wallpaper() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black"
      aria-hidden="true"
      data-node-id="3:86"
    >
      <div
        className="absolute inset-0 bg-repeat-x"
        style={{
          backgroundImage: `url(${chatWallpaper})`,
          backgroundSize: 'auto 100%',
          backgroundPosition: 'center top',
        }}
      />
    </div>
  )
}
