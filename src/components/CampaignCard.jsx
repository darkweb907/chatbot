import campaignBag from '../assets/figma/campaign-bag.png'
import iconEllipse from '../assets/figma/icon-ellipse.svg'

export function CampaignCard() {
  return (
    <section
      className="flex w-[289px] flex-col items-center justify-center gap-[15px] rounded-[20px] bg-surface p-[15px] md:w-full md:max-w-[420px] md:gap-5 md:rounded-[24px] md:border md:border-white/8 md:p-8 md:shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
      aria-labelledby="campaign-title"
      data-node-id="4:198"
      data-name="Campaign banner"
    >
      <div
        className="relative flex size-[80px] shrink-0 items-center justify-center md:scale-[1.12]"
        data-node-id="4:197"
      >
        <img
          className="absolute top-0 left-0 block"
          src={iconEllipse}
          alt=""
          width="80"
          height="80"
        />
        <img
          className="relative z-10 block size-[48px] object-cover"
          src={campaignBag}
          alt="Campaign reward bag"
          width="48"
          height="48"
        />
      </div>

      <div
        className="flex w-full flex-col items-center gap-[5px] text-center md:gap-2"
        data-node-id="4:181"
      >
        <h1
          id="campaign-title"
          className="text-[17px] font-bold leading-[1.5] text-white md:text-[22px] md:leading-[1.35]"
          data-node-id="4:183"
        >
          Moniebolt Campaign is Live
        </h1>
        <p
          className="text-[12px] font-medium leading-[1.5] text-secondary md:text-[14px] md:leading-[1.6]"
          data-node-id="4:184"
        >
          Join the campaign to receive up to 2,000 USDT account credits from
          Moniebolt into your account when Moniebolt launches, and claim $MONEY
          tokens.
        </p>
      </div>
    </section>
  )
}
