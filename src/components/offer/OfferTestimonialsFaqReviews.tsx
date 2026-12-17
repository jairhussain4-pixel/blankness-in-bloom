import { useState } from "react";
import { ChevronDown, Star } from "lucide-react";
import {
  CLASSROOM_TESTIMONIALS,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  PRODUCT_INFO,
  REVIEW_HISTOGRAM,
} from "@/data/offer-data";

interface OfferTestimonialsFaqReviewsProps {
  searchQuery: string;
}

function StarRow({ count, size = "sm" }: { count: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${cls} ${
            i < count ? "fill-[#f7931a] text-[#f7931a]" : "fill-neutral-200 text-neutral-300"
          }`}
        />
      ))}
    </span>
  );
}

export function OfferTestimonialsFaqReviews({ searchQuery }: OfferTestimonialsFaqReviewsProps) {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFaqs = normalizedQuery
    ? FAQ_ITEMS.filter(
        (f) =>
          f.question.toLowerCase().includes(normalizedQuery) ||
          f.answer.toLowerCase().includes(normalizedQuery),
      )
    : FAQ_ITEMS;

  const filteredReviews = CUSTOMER_REVIEWS.filter((rev) => {
    if (selectedRating !== null && rev.rating !== selectedRating) return false;
    if (!normalizedQuery) return true;
    return (
      rev.title.toLowerCase().includes(normalizedQuery) ||
      rev.body.toLowerCase().includes(normalizedQuery) ||
      rev.author.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <>
      {/* Classroom-Tested Testimonials */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <h2 className="text-2xl sm:text-[30px] font-semibold text-center mb-6 sm:mb-8 text-neutral-900">
          Classroom-tested by <strong className="text-[#ff499b]">15,000+ teachers</strong>
        </h2>

        <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto pb-2 offer-scrollbar-hide">
          {CLASSROOM_TESTIMONIALS.map((item) => (
            <article
              key={item.author}
              className="w-[300px] md:w-auto shrink-0 rounded-[5px] bg-[#f7941a]/10 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="mb-2" aria-label="5 out of 5 stars">
                  <StarRow count={5} />
                </div>
                <p className="text-sm text-neutral-800 italic leading-relaxed">{item.quote}</p>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.author}
                  width={40}
                  height={40}
                  loading="lazy"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-sm font-semibold text-neutral-900">{item.author}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="bg-[#f2f2f2] py-10 sm:py-14 my-4">
        <div className="max-w-[780px] mx-auto px-5">
          <h2 className="text-2xl sm:text-[30px] font-semibold text-center mb-6 sm:mb-10 text-neutral-900">
            Frequently Asked Questions
          </h2>

          <div className="space-y-2">
            {filteredFaqs.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0 || Boolean(normalizedQuery)}
                className="offer-accordion rounded-[5px] border border-black/10 bg-white px-5 py-4"
              >
                <summary className="flex items-center justify-between gap-4 text-base sm:text-xl font-medium text-black">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-5 h-5 shrink-0 text-neutral-700" />
                </summary>
                <div className="mt-4 pt-4 border-t border-black/10 text-sm sm:text-base text-[#626262] leading-relaxed">
                  {faq.strongText ? (
                    <p>
                      The products are <strong>{faq.strongText}</strong>. Sharing, distributing, or
                      using these materials for commercial purposes is strictly prohibited. If
                      colleagues are interested, please direct them to our product page. Thank you
                      for respecting our copyright.
                    </p>
                  ) : (
                    <p>{faq.answer}</p>
                  )}
                </div>
              </details>
            ))}

            {filteredFaqs.length === 0 && (
              <p className="text-center text-sm text-neutral-600 py-4">
                No FAQs match &ldquo;{searchQuery}&rdquo;.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews (Judge.me style) */}
      <section id="reviews" className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-[28px] font-semibold text-neutral-900">
            Customer Reviews
          </h2>
          <div className="mt-3 flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <StarRow count={5} size="md" />
                <span className="text-lg font-bold text-neutral-900">
                  {PRODUCT_INFO.rating} out of 5
                </span>
              </div>
              <p className="text-sm text-[#626262] mt-1">
                Based on {PRODUCT_INFO.reviewCount} reviews
              </p>
            </div>

            <div className="w-full max-w-xs space-y-1.5">
              {REVIEW_HISTOGRAM.map((row) => {
                const isSelected = selectedRating === row.rating;
                return (
                  <button
                    key={row.rating}
                    type="button"
                    onClick={() =>
                      setSelectedRating((prev) => (prev === row.rating ? null : row.rating))
                    }
                    className={`w-full flex items-center gap-2 text-xs rounded px-1.5 py-0.5 transition-colors cursor-pointer ${
                      isSelected ? "bg-[#ff499b]/15 font-semibold" : "hover:bg-neutral-100"
                    }`}
                    aria-label={`${row.percentage}% (${row.frequency}) reviews with ${row.rating} star rating`}
                  >
                    <StarRow count={row.rating} />
                    <span className="flex-1 h-3 bg-neutral-200 rounded-sm overflow-hidden">
                      <span
                        className="block h-full bg-[#f7931a]"
                        style={{ width: `${row.percentage}%` }}
                      />
                    </span>
                    <span className="w-8 text-right text-neutral-700">{row.percentage}%</span>
                    <span className="w-10 text-right text-neutral-500">({row.frequency})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedRating !== null && (
            <button
              type="button"
              onClick={() => setSelectedRating(null)}
              className="mt-4 text-xs font-semibold text-[#d72575] underline cursor-pointer"
            >
              Clear {selectedRating}-star filter
            </button>
          )}
        </div>

        <div className="divide-y divide-black/10 border-t border-b border-black/10">
          {filteredReviews.map((review) => (
            <article key={review.id} className="py-5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-neutral-100 border border-black/10 flex items-center justify-center font-bold text-sm text-[#d72575]">
                    {review.initial}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-neutral-900">
                        {review.author}
                      </span>
                      {review.verified && (
                        <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-[#d0f0bb] text-[#266e0c]">
                          Verified Buyer
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5" aria-label={`${review.rating} star review`}>
                      <StarRow count={review.rating} />
                    </div>
                  </div>
                </div>
                <time className="text-xs text-neutral-500">{review.date}</time>
              </div>
              <h3 className="mt-3 text-sm font-bold text-neutral-900">{review.title}</h3>
              <p className="mt-1 text-sm text-neutral-700">{review.body}</p>
            </article>
          ))}

          {filteredReviews.length === 0 && (
            <p className="py-8 text-center text-sm text-neutral-500">
              No matching reviews in the current filter.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
