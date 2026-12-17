import { CheckCircle2, ChevronDown, Heart, ShieldCheck } from "lucide-react";
import {
  FAMILY_LOVE_POINTS,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  INCLUDED_CARDS,
} from "@/data/christmas-offer";

export function OfferSections() {
  return (
    <>
      {/* 3. What's Included (3 Visual Cards) */}
      <section id="included" className="max-w-[1140px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-heading text-[28px] sm:text-[36px] text-[#1C4D34] leading-tight">
            What&apos;s Included in Your Christmas Bundle
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INCLUDED_CARDS.map((card) => (
            <article
              key={card.title}
              className="bg-white border border-[#ead9b5] rounded-2xl overflow-hidden shadow-[0_6px_24px_rgba(60,40,10,0.06)] flex flex-col"
            >
              <div className="aspect-[4/3] w-full bg-[#f3e9d2] overflow-hidden border-b border-[#ead9b5]">
                <img
                  src={card.image}
                  alt={card.alt}
                  width={600}
                  height={450}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <h3 className="font-heading text-xl sm:text-[22px] text-[#1C4D34] leading-snug mb-2">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#2D2621]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Peek Inside the Book */}
      <section
        id="peek-inside"
        className="bg-[#f3e9d2]/60 border-y border-[#C49634]/25 py-10 sm:py-14"
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-heading text-[28px] sm:text-[36px] text-[#1C4D34] leading-tight">
              Peek Inside the Book
            </h2>
            <p className="mt-2.5 text-base sm:text-[17px] text-[#2D2621]">
              Every page is illustrated in a warm, classic storybook style, and every page features
              their name.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="bg-white border border-[#ead9b5] rounded-2xl p-3 sm:p-4 shadow-sm">
              <img
                src="/img/showcase-storybook-pages.jpg"
                alt="Full-color illustrated pages inside The Night Noah Saved Christmas storybook"
                width={1024}
                height={576}
                loading="lazy"
                className="w-full h-auto rounded-xl object-cover"
              />
              <figcaption className="mt-3 text-center text-sm font-bold text-[#1C4D34]">
                Full-Color Illustrated Storybook Pages &amp; Dedication
              </figcaption>
            </figure>

            <figure className="bg-white border border-[#ead9b5] rounded-2xl p-3 sm:p-4 shadow-sm">
              <img
                src="/img/showcase-coloring-pages.jpg"
                alt="Matching black-and-white Christmas coloring book pages"
                width={1024}
                height={576}
                loading="lazy"
                className="w-full h-auto rounded-xl object-cover"
              />
              <figcaption className="mt-3 text-center text-sm font-bold text-[#1C4D34]">
                Matching Black-and-White Coloring Book Pages
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. How It Works (3 Simple Steps) */}
      <section id="how-it-works" className="max-w-[1140px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-heading text-[28px] sm:text-[36px] text-[#1C4D34] leading-tight">
            Ready in 3 Simple Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-[#ead9b5] rounded-2xl p-6 text-center shadow-[0_4px_18px_rgba(60,40,10,0.05)]"
            >
              <span className="inline-grid place-items-center w-11 h-11 rounded-full bg-[#AA2022] text-white font-heading text-xl mb-3">
                {item.step}
              </span>
              <h3 className="font-heading text-xl text-[#1C4D34] mb-2">{item.title}</h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#2D2621]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Why Families Love Giving It */}
      <section className="max-w-[960px] mx-auto px-4 sm:px-6 pb-10 sm:pb-14">
        <div className="bg-white border border-[#ead9b5] rounded-2xl p-6 sm:p-10 shadow-[0_6px_24px_rgba(60,40,10,0.06)]">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Heart className="w-6 h-6 text-[#AA2022] shrink-0" aria-hidden="true" />
            <h2 className="font-heading text-[26px] sm:text-[34px] text-[#1C4D34] text-center leading-tight">
              Why Families Love Giving It
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {FAMILY_LOVE_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 bg-[#FBF5E6] border border-[#ead9b5] rounded-xl p-4 text-sm sm:text-[15px] leading-relaxed text-[#2D2621]"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#1C4D34] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. 15-Day Money-Back Guarantee */}
      <section id="guarantee" className="max-w-[960px] mx-auto px-4 sm:px-6 pb-10 sm:pb-14">
        <div className="bg-[#1C4D34] text-white rounded-2xl border-2 border-[#C49634] p-6 sm:p-10 text-center shadow-md">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#F4CD6E] text-[#1C4D34] mb-3">
            <ShieldCheck className="w-7 h-7" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-[26px] sm:text-[34px] text-[#F4CD6E] leading-tight mb-3">
            15-Day Money-Back Guarantee
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-[17px] leading-relaxed text-[#FBF5E6]">
            If you&apos;re not happy with your book for any reason, email us within 15 days of your
            purchase and we&apos;ll refund you in full. No questions asked.
          </p>
        </div>
      </section>

      {/* 8. FAQ Accordion */}
      <section id="faq" className="bg-[#f3e9d2]/60 border-t border-[#C49634]/25 py-10 sm:py-14">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6">
          <h2 className="font-heading text-[28px] sm:text-[36px] text-[#1C4D34] text-center mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="xmas-accordion bg-white border border-[#ead9b5] rounded-xl px-5 py-4 shadow-sm"
              >
                <summary className="flex items-center justify-between gap-4 text-base sm:text-lg font-bold text-[#1C4D34]">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-5 h-5 shrink-0 text-[#AA2022]" aria-hidden="true" />
                </summary>
                <div className="mt-3 pt-3 border-t border-[#ead9b5] text-sm sm:text-[15px] leading-relaxed text-[#2D2621]">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-[#1C4D34] text-[#FBF5E6] py-8 px-4 text-center text-xs sm:text-sm pb-24 md:pb-8">
        <div className="max-w-[1140px] mx-auto space-y-2">
          <p className="font-heading text-lg text-[#F4CD6E]">
            The Night Your Child Saved Christmas
          </p>
          <p className="opacity-90">
            Instant digital PDF bundle · US Letter (8.5&times;11&quot;) · 15-day money-back
            guarantee
          </p>
        </div>
      </footer>
    </>
  );
}
