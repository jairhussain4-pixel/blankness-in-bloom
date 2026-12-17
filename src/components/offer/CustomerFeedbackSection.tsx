import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { CUSTOMER_FEEDBACK_CARDS } from "@/data/offer-data";

export function CustomerFeedbackSection() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollCards = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el || typeof el.scrollBy !== "function") return;
    el.scrollBy({ left: direction * 290, behavior: "smooth" });
  };

  return (
    <section id="customer-feedback" className="mt-5" aria-label="Customer feedback">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <h3 className="text-xs sm:text-sm font-bold text-[#1C4D34] uppercase tracking-wide m-0">
          What Parents &amp; Grandparents Say
        </h3>
        <div className="flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            aria-label="Scroll feedback left"
            className="w-7 h-7 rounded-full border border-[#F0E4D0] bg-[#FDF6EC] text-[#1D4D3E] hover:border-[#C49634] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollCards(1)}
            aria-label="Scroll feedback right"
            className="w-7 h-7 rounded-full border border-[#F0E4D0] bg-[#FDF6EC] text-[#1D4D3E] hover:border-[#C49634] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal swipeable carousel on mobile / 2-column grid on desktop */}
      <div
        ref={scrollerRef}
        className="flex gap-3 overflow-x-auto pb-2 px-0.5 snap-x touch-pan-x scroll-smooth offer-scrollbar-hide md:grid md:grid-cols-2 md:gap-3.5 md:overflow-visible md:pb-0 md:px-0"
      >
        {CUSTOMER_FEEDBACK_CARDS.map((item) => (
          <article
            key={item.id}
            className="snap-start shrink-0 w-[84%] sm:w-[270px] md:w-auto md:shrink rounded-2xl bg-[#FDF6EC] border border-[#F0E4D0] p-5 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div
                className="flex items-center gap-1 mb-2.5 text-[#F5B301]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#F5B301] text-[#F5B301]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm text-[#2B2B2B] italic leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full bg-[#E9DFC9] text-[#1D4D3E] font-semibold text-xs flex items-center justify-center shrink-0"
              >
                {item.initials}
              </span>
              <span className="text-sm font-bold text-[#1D4D3E]">{item.author}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
