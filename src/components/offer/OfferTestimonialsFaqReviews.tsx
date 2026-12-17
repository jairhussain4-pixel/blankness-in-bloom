import { CheckCircle2, ChevronDown, ShieldCheck } from "lucide-react";
import {
  FAMILY_LOVE_POINTS,
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  INCLUDED_CARDS,
} from "@/data/offer-data";

export function OfferTestimonialsFaqReviews() {
  return (
    <>
      {/* What's Included (3 Visual Cards) */}
      <section id="included" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <h2 className="font-heading text-2xl sm:text-[32px] font-normal text-center mb-6 sm:mb-8 text-[#1C4D34]">
          What&apos;s Included in Your Christmas Bundle
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INCLUDED_CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-[8px] border border-[#ead9b5] bg-white overflow-hidden shadow-sm flex flex-col"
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
              <div className="p-5 flex-1 flex flex-col">
                <span
                  className={`inline-block w-max px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide text-white mb-2.5 ${
                    card.isMain ? "bg-[#AA2022]" : "bg-[#1C4D34]"
                  }`}
                >
                  {card.badge}
                </span>
                <h3 className="font-heading text-xl text-[#1C4D34] mb-2">{card.title}</h3>
                <p className="text-sm text-[#2D2621] leading-relaxed">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Peek Inside the Book */}
      <section
        id="peek-inside"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10"
      >
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <h2 className="font-heading text-2xl sm:text-[32px] font-normal text-[#1C4D34]">
            Peek Inside the Book
          </h2>
          <p className="mt-2 text-base text-[#2D2621]">
            Every page is illustrated in a warm, classic storybook style, and every page features
            their name.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure className="rounded-[8px] border border-[#ead9b5] bg-white p-3 sm:p-4 shadow-sm">
            <img
              src="/img/showcase-storybook-pages.jpg"
              alt="Sample full-color illustrated storybook pages"
              width={1024}
              height={576}
              loading="lazy"
              className="w-full h-auto rounded object-cover"
            />
            <figcaption className="mt-3 text-center text-sm font-bold text-[#1C4D34]">
              Full-Color Illustrated Storybook Pages
            </figcaption>
          </figure>

          <figure className="rounded-[8px] border border-[#ead9b5] bg-white p-3 sm:p-4 shadow-sm">
            <img
              src="/img/showcase-coloring-pages.jpg"
              alt="Sample black-and-white Christmas coloring book pages"
              width={1024}
              height={576}
              loading="lazy"
              className="w-full h-auto rounded object-cover"
            />
            <figcaption className="mt-3 text-center text-sm font-bold text-[#1C4D34]">
              Matching Coloring Book Pages
            </figcaption>
          </figure>
        </div>
      </section>

      {/* How It Works (3 Simple Steps) & Why Families Love Giving It */}
      <section
        id="how-it-works"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10"
      >
        <div>
          <h2 className="font-heading text-2xl sm:text-[32px] font-normal text-center mb-6 sm:mb-8 text-[#1C4D34]">
            Ready in 3 Simple Steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-[8px] border border-[#ead9b5] bg-white p-6 text-center shadow-sm"
              >
                <span className="inline-grid place-items-center w-10 h-10 rounded-full bg-[#AA2022] text-white font-heading text-lg mb-3">
                  {item.step}
                </span>
                <h3 className="font-heading text-xl text-[#1C4D34] mb-2">{item.title}</h3>
                <p className="text-sm text-[#2D2621] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[8px] border border-[#ead9b5] bg-white p-6 sm:p-8 shadow-sm">
          <h2 className="font-heading text-2xl sm:text-[30px] font-normal text-center mb-6 text-[#1C4D34]">
            Why Families Love Giving It
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FAMILY_LOVE_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-md bg-[#FBF5E6] border border-[#ead9b5] p-4 text-sm sm:text-[15px] text-[#2D2621]"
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

        {/* 15-Day Money-Back Guarantee */}
        <div
          id="guarantee"
          className="rounded-[8px] border-2 border-[#C49634] bg-[#1C4D34] text-white p-6 sm:p-8 text-center shadow-sm"
        >
          <ShieldCheck
            className="w-10 h-10 text-[#F4CD6E] mx-auto mb-2"
            aria-hidden="true"
          />
          <h2 className="font-heading text-2xl sm:text-[30px] font-normal text-[#F4CD6E] mb-2">
            15-Day Money-Back Guarantee
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base leading-relaxed text-[#FBF5E6]">
            If you&apos;re not happy with your book for any reason, email us within 15 days of your
            purchase and we&apos;ll refund you in full. No questions asked.
          </p>
        </div>
      </section>

      {/* Frequently Asked Questions (exact cloned FAQ block) */}
      <section id="faq" className="bg-[#f3e9d2] py-10 sm:py-14 my-4">
        <div className="max-w-[780px] mx-auto px-5">
          <h2 className="font-heading text-2xl sm:text-[30px] font-normal text-center mb-6 sm:mb-10 text-[#1C4D34]">
            Frequently Asked Questions
          </h2>

          <div className="space-y-2">
            {FAQ_ITEMS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="offer-accordion rounded-[5px] border border-[#ead9b5] bg-white px-5 py-4"
              >
                <summary className="flex items-center justify-between gap-4 text-base sm:text-xl font-bold text-[#1C4D34]">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-5 h-5 shrink-0 text-[#AA2022]" aria-hidden="true" />
                </summary>
                <div className="mt-4 pt-4 border-t border-[#ead9b5] text-sm sm:text-base text-[#2D2621] leading-relaxed">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
