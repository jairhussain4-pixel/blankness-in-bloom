import { useState } from "react";
import { ChevronDown, ExternalLink, Play, Star } from "lucide-react";
import {
  BUNDLE_BONUSES,
  BUNDLE_INCLUDES,
  GIFT_TIERS,
  HERO_TESTIMONIAL,
  PRODUCT_FEATURES,
  PRODUCT_INFO,
  formatMoney,
  type FbtBundleItem,
} from "@/data/offer-data";
import { FbtSection } from "./FbtSection";

interface ProductBuyBoxProps {
  cartSubtotalCents: number;
  onAddMainBundle: (openCheckout?: boolean) => void;
  onAddFbtBundles: (items: FbtBundleItem[]) => void;
}

export function ProductBuyBox({
  cartSubtotalCents,
  onAddMainBundle,
  onAddFbtBundles,
}: ProductBuyBoxProps) {
  const [ytLoaded, setYtLoaded] = useState(false);

  return (
    <div className="flex flex-col">
      {/* Desktop Title & Reviews */}
      <h1 className="hidden md:block text-[28px] lg:text-[30px] font-bold leading-tight text-neutral-900">
        {PRODUCT_INFO.title}
      </h1>

      <a
        href="#reviews"
        className="hidden md:inline-flex items-center gap-2 mt-2 text-[#626262] hover:text-[#d72575] transition-colors w-max"
      >
        <span className="inline-flex items-center gap-0.5 text-[#f7931a]" aria-hidden="true">
          <Star className="w-4 h-4 fill-[#f7931a]" />
        </span>
        <span className="font-semibold text-base text-neutral-900">{PRODUCT_INFO.rating}</span>
        <span className="text-base">({PRODUCT_INFO.reviewCount} Reviews)</span>
      </a>

      {/* 6 Product Features */}
      <div className="mt-4 pb-3 flex md:grid md:grid-cols-2 gap-3 md:gap-x-6 md:gap-y-3 overflow-x-auto offer-scrollbar-hide">
        {PRODUCT_FEATURES.map((feat) => (
          <div
            key={feat.label}
            className="flex items-center gap-2 shrink-0 bg-black/[0.04] md:bg-transparent px-3 py-2 md:p-0 rounded-md"
          >
            <img
              src={feat.icon}
              alt=""
              width={24}
              height={24}
              className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0"
            />
            <span className="text-sm sm:text-base font-medium text-[#626262] whitespace-nowrap">
              {feat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Price Block */}
      <div className="pt-2 flex items-baseline gap-3">
        <span className="text-2xl sm:text-[26px] font-bold text-black">
          {formatMoney(PRODUCT_INFO.priceCents)}
        </span>
        <span className="text-lg text-neutral-500 line-through">
          {formatMoney(PRODUCT_INFO.compareAtPriceCents)}
        </span>
      </div>

      <p className="mt-1 text-base font-medium text-[#17b31b]">
        Save <strong>${PRODUCT_INFO.savingsDollars}</strong> Today{" "}
        <strong>({PRODUCT_INFO.discountPercent}% OFF)</strong>
      </p>

      {/* Primary Buy Buttons */}
      <div className="mt-4 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onAddMainBundle(false)}
          className="h-11 rounded bg-[#ff499b] hover:bg-[#e53586] text-white font-bold text-[15px] uppercase tracking-wide transition-colors cursor-pointer"
        >
          Add to cart
        </button>
        <button
          type="button"
          onClick={() => onAddMainBundle(true)}
          className="h-11 rounded bg-[#5a31f4] hover:bg-[#4922db] text-white font-bold text-[15px] transition-colors cursor-pointer"
        >
          Buy it now
        </button>
      </div>

      {/* Free Gift Tiers */}
      <div className="rounded-xl bg-[#266e0c]/[0.08] p-4 sm:p-5 mb-6 space-y-4">
        {GIFT_TIERS.map((tier) => {
          const unlocked = cartSubtotalCents >= tier.threshold;
          return (
            <div key={tier.threshold} className="space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="font-semibold text-base sm:text-lg text-black m-0">
                  {tier.heading}
                </h3>
                {unlocked && (
                  <span className="px-2 py-0.5 rounded bg-[#d0f0bb] text-[#266e0c] text-xs font-bold uppercase">
                    Unlocked!
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tier.items.map((gift) => (
                  <div key={gift.title} className="flex items-center gap-3">
                    <img
                      src={gift.image}
                      alt={gift.title}
                      width={70}
                      height={70}
                      loading="lazy"
                      className="w-[66px] h-[66px] rounded-md object-cover shrink-0 bg-white border border-black/10"
                    />
                    <div>
                      <p className="text-sm font-medium text-black leading-snug mb-1">
                        {gift.title}
                      </p>
                      <span className="inline-block bg-[#d0f0bb] text-[#266e0c] text-xs font-semibold uppercase px-1.5 py-0.5 rounded">
                        FREE
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Hero Testimonial Box */}
      <div className="mb-6 rounded-md bg-[#f7941a]/10 px-5 py-4">
        <div className="flex items-center gap-1 mb-1.5 text-[#f7931a]" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-[#f7931a]" />
          ))}
        </div>
        <p className="text-sm text-neutral-800 italic leading-relaxed">{HERO_TESTIMONIAL.quote}</p>
        <div className="mt-3 flex items-center gap-2.5">
          <img
            src={HERO_TESTIMONIAL.avatar}
            alt="Teacher testimonial avatar"
            width={40}
            height={40}
            loading="lazy"
            className="w-10 h-10 rounded-full object-cover"
          />
          <span className="text-sm font-semibold text-neutral-900">{HERO_TESTIMONIAL.author}</span>
        </div>
      </div>

      {/* Frequently Bought Together */}
      <FbtSection onAddBundles={onAddFbtBundles} />

      {/* Product Intro Bullets */}
      <div className="space-y-2.5 text-[15px] text-neutral-800 mb-4">
        <p>💛 A small purchase that gives back a Sunday.</p>
        <p>
          🟢 Your students can practice letter recognition, letter tracing, handwriting, and
          phonics.
        </p>
        <p>🟢 Low Prep Required. Simply print and go.</p>
        <p>🟢 Perfect for centers, homework, morning work, and more.</p>
      </div>

      {/* Buy 3 Get 1 Free Banner Image */}
      <div id="buy-3-get-1" className="my-4 text-center">
        <a
          href={PRODUCT_INFO.buy3Get1Url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg overflow-hidden border border-black/10 hover:opacity-95 transition-opacity"
        >
          <img
            src="/images/description/buy-3-get-1-free.jpg"
            alt="Buy 3 Get 1 Free special bundle offer"
            width={480}
            height={480}
            loading="lazy"
            className="max-w-full h-auto mx-auto"
          />
        </a>
      </div>

      {/* TPT Link */}
      <p className="text-sm font-medium text-[#626262] mb-5">
        Also available on TPT:{" "}
        <a
          href={PRODUCT_INFO.tptUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#d72575] underline inline-flex items-center gap-1"
        >
          Buy on TPT <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </p>

      {/* Product Accordions using native <details> */}
      <div id="included" className="space-y-2">
        <details open className="offer-accordion rounded-md border border-black/10 bg-[#f5f5f5] p-4 sm:p-5">
          <summary className="flex items-center justify-between gap-4 text-lg sm:text-xl font-medium text-black">
            <span>What is included in this bundle?</span>
            <ChevronDown className="w-5 h-5 shrink-0 text-neutral-700" />
          </summary>
          <div className="mt-4 pt-4 border-t border-black/10 text-sm sm:text-base text-neutral-900 space-y-3">
            <ul className="list-disc pl-5 space-y-2">
              {BUNDLE_INCLUDES.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong> {item.detail}{" "}
                  {item.previewUrl && (
                    <a
                      href={item.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#d72575] underline font-medium"
                    >
                      - preview here
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <h4 className="font-bold text-base pt-2">BONUS:</h4>
            <ul className="list-disc pl-5 space-y-2">
              {BUNDLE_BONUSES.map((bonus) => (
                <li key={bonus.title}>
                  <strong>{bonus.title}</strong> {bonus.detail}{" "}
                  {bonus.previewUrl && (
                    <a
                      href={bonus.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#d72575] underline font-medium"
                    >
                      - preview here
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <div className="pt-2 text-center">
              <img
                src="/images/description/whats-included-slide-3.jpg"
                alt="Bundle contents visual overview"
                width={480}
                height={480}
                loading="lazy"
                className="mx-auto rounded-md max-w-full h-auto"
              />
            </div>
          </div>
        </details>

        <details id="sneak-peek" open className="offer-accordion rounded-md border border-black/10 bg-[#f5f5f5] p-4 sm:p-5">
          <summary className="flex items-center justify-between gap-4 text-lg sm:text-xl font-medium text-black">
            <span>Sneak peek inside the bundle</span>
            <ChevronDown className="w-5 h-5 shrink-0 text-neutral-700" />
          </summary>
          <div className="mt-4 pt-4 border-t border-black/10 text-center space-y-5 text-neutral-900">
            <div>
              <h3 className="text-lg font-bold mb-3">
                Letter of the Week Packet (1,250 PAGES, 25 pages for each letter - $45)
              </h3>
              <img
                src="/images/description/letter-of-the-week-peek.gif"
                alt="Animated flip-through of Letter of the Week worksheets"
                width={480}
                height={480}
                loading="lazy"
                className="mx-auto rounded-md max-w-full h-auto"
              />
            </div>

            <div>
              <h3 className="text-lg font-bold">
                Alphabet Practice Worksheets for More Advanced Students ($5)
              </h3>
              <p className="text-sm text-neutral-600 mb-3">
                Classroom-tested by over 20,000 teachers.
              </p>
              <img
                src="/images/description/advanced-worksheets.jpg"
                alt="Alphabet Practice Worksheets for More Advanced Students"
                width={480}
                height={480}
                loading="lazy"
                className="mx-auto rounded-md max-w-full h-auto"
              />
            </div>

            <div>
              <h3 className="text-lg font-bold mb-3">
                Printable Centers BUNDLE (30 centers, 573 printable pages valued at $50)
              </h3>
              <img
                src="/images/description/printable-centers-peek.jpg"
                alt="Printable Alphabet Centers Bundle preview"
                width={480}
                height={480}
                loading="lazy"
                className="mx-auto rounded-md max-w-full h-auto"
              />
            </div>

            <div id="bonus-video">
              <h3 className="text-lg font-bold mb-3">
                BONUS 1: Digital Alphabet Centers for Google Slides and SeeSaw (valued at $50)
              </h3>
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black">
                {ytLoaded ? (
                  <iframe
                    src={`${PRODUCT_INFO.youtubeEmbedUrl}?autoplay=1`}
                    title="YouTube video player - Digital Alphabet Centers"
                    sandbox="allow-scripts allow-presentation allow-popups"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setYtLoaded(true)}
                    aria-label="Play Bonus 1 Digital Alphabet Centers YouTube video"
                    className="group relative w-full h-full flex items-center justify-center cursor-pointer"
                  >
                    <img
                      src={PRODUCT_INFO.youtubePoster}
                      alt="Bonus 1 Digital Alphabet Centers video thumbnail"
                      width={480}
                      height={360}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
                    <span className="relative z-10 w-16 h-16 rounded-full bg-[#ff499b] text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Play className="w-7 h-7 fill-white ml-1" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </details>

        <details className="offer-accordion rounded-md border border-black/10 bg-[#f5f5f5] p-4 sm:p-5">
          <summary className="flex items-center justify-between gap-4 text-lg sm:text-xl font-medium text-black">
            <span>Why should you choose this bundle?</span>
            <ChevronDown className="w-5 h-5 shrink-0 text-neutral-700" />
          </summary>
          <div className="mt-4 pt-4 border-t border-black/10 text-sm sm:text-base text-neutral-900 space-y-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Your students can easily <strong>learn through play</strong> using colorful alphabet
                centers.
              </li>
              <li>
                You don&apos;t have to search the internet for hours on end because you have the
                perfect worksheets <strong>one click away.</strong>
              </li>
              <li>
                You have <strong>a step-by-step plan</strong> for how to teach each letter of the
                alphabet.
              </li>
              <li>
                You can use a bundle created by a teacher with{" "}
                <strong>10 years of experience in the classroom.</strong>
              </li>
            </ul>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Save money</strong> that you&apos;d spend on individual activities.
              </li>
              <li>
                <strong>Save time.</strong> Get your after-school hours and weekends back and spend
                more time with your loved ones.
              </li>
              <li>
                <strong>Don&apos;t let your students fall behind.</strong>
              </li>
              <li>
                <strong>Practice a wide variety of skills:</strong> fine motor skills, pencil
                control, letter recognition, tracing, letter identification, writing, reading
                sentences, and more.
              </li>
            </ul>
          </div>
        </details>
      </div>
    </div>
  );
}
