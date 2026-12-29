import campaignBag from '../assets/figma/campaign-bag.png'
import iconEllipse from '../assets/figma/icon-ellipse.svg'

export function CampaignCard() {
  return (
    <section
      className="my-auto flex w-full max-w-[340px] flex-col items-center justify-center gap-4 rounded-[20px] border border-white/8 bg-surface p-5 shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:max-w-[400px] sm:gap-5 sm:rounded-[24px] sm:p-7 md:max-w-[420px] md:p-8"
      aria-labelledby="campaign-title"
      data-node-id="4:198"
      data-name="Campaign banner"
    >
      <div
        className="relative flex size-[76px] shrink-0 items-center justify-center sm:size-[86px] md:size-[90px]"
        data-node-id="4:197"
      >
        <img
          className="absolute inset-0 block size-full"
          src={iconEllipse}
          alt=""
          width="90"
          height="90"
        />
        <img
          className="relative z-10 block size-[44px] object-cover sm:size-[50px] md:size-[54px]"
          src={campaignBag}
          alt="Campaign reward bag"
          width="54"
          height="54"
        />
      </div>

      <div
        className="flex w-full flex-col items-center gap-1.5 text-center sm:gap-2"
        data-node-id="4:181"
      >
        <h1
          id="campaign-title"
          className="text-[17px] font-bold leading-[1.4] text-white sm:text-[20px] md:text-[22px] md:leading-[1.35]"
          data-node-id="4:183"
        >
          Moniebolt Campaign is Live
        </h1>
        <p
          className="text-[12.5px] font-medium leading-[1.55] text-secondary sm:text-[13.5px] md:text-[14px] md:leading-[1.6]"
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
