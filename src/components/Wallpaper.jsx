import wallpaperTile from '../assets/figma/wallpaper-tile.png'

export function Wallpaper() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black"
      aria-hidden="true"
      data-node-id="3:86"
    >
      {/* Telegram-style Color + Pattern dark wallpaper mask using MoneiBolt doodles */}
      <div
        className="wallpaper-pattern absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 85% 70% at 50% 48%, rgba(74, 96, 80, 0.72) 0%, rgba(48, 62, 52, 0.56) 55%, rgba(28, 36, 30, 0.38) 100%)',
          WebkitMaskImage: `url(${wallpaperTile})`,
          maskImage: `url(${wallpaperTile})`,
          WebkitMaskRepeat: 'repeat',
          maskRepeat: 'repeat',
          WebkitMaskPosition: 'center top',
          maskPosition: 'center top',
        }}
      />
      {/* Gentle edge vignette so doodles stay evenly visible top-to-bottom without harsh cutoff */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.42)_100%)]" />
    </div>
  )
}
