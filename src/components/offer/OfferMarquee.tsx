import { Sparkles } from "lucide-react";

interface OfferMarqueeProps {
  compact?: boolean;
}

const MARQUEE_ITEMS = [
  { strong: "Instant", text: "PDF download" },
  { strong: "Ready in", text: "2 minutes" },
  { strong: "Print at home", text: "or read on a tablet" },
  { strong: "15-day", text: "money-back guarantee" },
];

function MarqueeSequence({ compact }: { compact: boolean }) {
  return (
    <>
      {MARQUEE_ITEMS.map((item) => (
        <div key={item.text} className="contents">
          <div
            className={
              compact
                ? "text-[14px] sm:text-[15px] text-[#5b5045] whitespace-nowrap"
                : "text-[18px] sm:text-[22px] text-[#5b5045] whitespace-nowrap"
            }
          >
            <strong className="text-[#1C4D34] font-bold">{item.strong}</strong> {item.text}
          </div>
          <Sparkles
            aria-hidden="true"
            className={
              compact
                ? "w-4 h-4 sm:w-5 sm:h-5 text-[#C49634] shrink-0"
                : "w-6 h-6 sm:w-7 sm:h-7 text-[#C49634] shrink-0"
            }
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
        className={`offer-marquee relative flex overflow-hidden select-none gap-8 bg-[#1C4D34]/10 border-y border-[#C49634]/25 ${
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
