interface OfferMarqueeProps {
  compact?: boolean;
}

const MARQUEE_STATS = [
  { strong: "70,000+", text: "5-star reviews" },
  { strong: "367", text: "resources" },
  { strong: "250,000+", text: "happy teachers and parents" },
];

function MarqueeSequence({ compact }: { compact: boolean }) {
  return (
    <>
      {MARQUEE_STATS.map((stat) => (
        <div key={stat.text} className="contents">
          <div
            className={
              compact
                ? "text-[14px] sm:text-[15px] text-[#626262] whitespace-nowrap"
                : "text-[18px] sm:text-[22px] text-[#626262] whitespace-nowrap"
            }
          >
            <strong className="text-black font-bold">{stat.strong}</strong> {stat.text}
          </div>
          <img
            src="/images/brand/graduate-hat.png"
            alt=""
            width={compact ? 20 : 28}
            height={compact ? 20 : 28}
            className={compact ? "w-4 h-4 sm:w-5 sm:h-5 object-contain shrink-0" : "w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0"}
          />
        </div>
      ))}
    </>
  );
}

export function OfferMarquee({ compact = false }: OfferMarqueeProps) {
  return (
    <div className={compact ? "py-0" : "py-5 sm:py-9"}>
      <div
        className={`offer-marquee relative flex overflow-hidden select-none gap-8 bg-[#ff499b]/15 ${
          compact ? "py-2.5" : "py-5 sm:py-6"
        }`}
      >
        <div className="offer-marquee-track">
          <MarqueeSequence compact={compact} />
        </div>
        <div className="offer-marquee-track" aria-hidden="true">
          <MarqueeSequence compact={compact} />
        </div>
      </div>
    </div>
  );
}
