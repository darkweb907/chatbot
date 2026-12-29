import wallpaperTile from '../assets/figma/wallpaper-tile.png'

export function Wallpaper() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[61px] bottom-0 z-0 overflow-hidden md:top-0"
      aria-hidden="true"
      data-node-id="3:86"
    >
      <div
        className="absolute inset-0 bg-repeat opacity-25"
        style={{
          backgroundImage: `url(${wallpaperTile})`,
          backgroundSize: '234px 266px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/25" />
    </div>
  )
}
