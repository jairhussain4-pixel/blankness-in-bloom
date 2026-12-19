import { useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  Clock,
  Printer,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import {
  BENEFIT_BULLETS,
  CHARACTERS,
  FAMILY_LOVE_POINTS,
  GABI_INDIVIDUAL_PORTRAITS,
  HOW_IT_WORKS_STEPS,
  INCLUDED_CARDS,
  PRODUCT_FEATURES,
  STORY_PAGE_ONE,
  WHOP_CHECKOUT_URL,
  type CharacterKey,
} from "@/data/offer-data";



interface ProductBuyBoxProps {
  nameValue: string;
  displayName: string;
  hasCustomName: boolean;
  charKey: CharacterKey;
  fromValue: string;
  onNameChange: (value: string) => void;
  onCharChange: (char: CharacterKey) => void;
  onFromChange: (value: string) => void;
  onCheckoutClick: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  checkoutPending?: boolean;
  checkoutError?: string;
}

function FeatureIcon({ id }: { id: string }) {
  const cls = "w-5 h-5 text-[#1C4D34] shrink-0";
  switch (id) {
    case "download":
      return <Zap className={cls} aria-hidden="true" />;
    case "print":
      return <Printer className={cls} aria-hidden="true" />;
    case "name":
      return <BookOpen className={cls} aria-hidden="true" />;
    case "chars":
      return <Users className={cls} aria-hidden="true" />;
    case "shipping":
      return <Clock className={cls} aria-hidden="true" />;
    case "guarantee":
    default:
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function ProductBuyBox({
  nameValue,
  displayName,
  hasCustomName,
  charKey,
  fromValue,
  onNameChange,
  onCharChange,
  onFromChange,
  onCheckoutClick,
  checkoutPending = false,
  checkoutError = "",
}: ProductBuyBoxProps) {
  const [previewTab, setPreviewTab] = useState<"cover" | "dedication" | "page1">("cover");
  const selectedChar = CHARACTERS.find((c) => c.key === charKey) ?? CHARACTERS[0];
  const selectedGender = selectedChar?.gender ?? "boy";
  const selectedTone = selectedChar?.tone ?? "light";
  const matchingChars = CHARACTERS.filter((c) => c.gender === selectedGender);
  const trimmedFrom = fromValue.trim();
  const formattedDisplayName = displayName
    ? displayName.charAt(0).toUpperCase() + displayName.slice(1)
    : displayName;
  const isLongName = formattedDisplayName.length > 9;
  const pageOneText = STORY_PAGE_ONE.text.split("{name}").join(formattedDisplayName);
  const ctaLabel = hasCustomName
    ? `Get ${displayName}'s Christmas Book — $17`
    : "Get Your Personalized Christmas Book — $17";

  const handleGenderSelect = (gender: "boy" | "girl") => {
    const nextChar =
      CHARACTERS.find((c) => c.gender === gender && c.tone === selectedTone) ??
      CHARACTERS.find((c) => c.gender === gender);
    if (nextChar && nextChar.key !== charKey) {
      onCharChange(nextChar.key);
    }
  };

  return (
    <div className="flex flex-col min-w-0">
      {/* Desktop Title & Subtitle */}
      <h1 className="hidden md:block font-heading text-[28px] lg:text-[34px] font-normal leading-tight text-[#1C4D34]">
        The Night {displayName} Saved Christmas — Personalized Storybook Bundle
      </h1>

      <p className="mt-2 text-base sm:text-[17px] leading-relaxed text-[#2D2621]">
        Put Your Child or Grandchild Inside Their Own Christmas Story — Ready to Print in 2
        Minutes.
      </p>

      {/* 6 Product Features (exact cloned 2-column icon strip) */}
      <div className="mt-4 pb-3 flex md:grid md:grid-cols-2 gap-3 md:gap-x-4 md:gap-y-2.5 overflow-x-auto md:overflow-visible offer-scrollbar-hide">
        {PRODUCT_FEATURES.map((feat) => (
          <div
            key={feat.label}
            className="flex items-center gap-2 shrink-0 md:shrink bg-[#f3e9d2]/80 md:bg-transparent px-3 py-2 md:p-0 rounded-md"
          >
            <FeatureIcon id={feat.id} />
            <span className="text-sm font-bold text-[#2D2621] whitespace-nowrap md:whitespace-normal leading-snug">
              {feat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Price Display above CTA */}
      <div className="pt-2 flex flex-wrap items-baseline gap-2.5">
        <s className="text-xl sm:text-2xl text-[#6d6258] font-normal">$47</s>
        <span className="font-heading text-3xl sm:text-[36px] text-[#AA2022]">$17</span>
        <span className="text-sm sm:text-base font-bold text-[#1C4D34]">
          — Includes 2 Free Bonuses
        </span>
      </div>

      {/* Compact 3-Step Live Personalizer right above CTA */}
      <form
        id="personalizer"
        onSubmit={(e) => e.preventDefault()}
        className="mt-4 bg-white border border-[#ead9b5] rounded-xl p-4 sm:p-5 shadow-[0_6px_24px_rgba(60,40,10,0.06)]"
        aria-label="Personalize your Christmas storybook"
      >
        <div>
          <label
            htmlFor="name"
            className="flex items-center flex-wrap font-bold text-[#1C4D34] text-sm sm:text-base mb-1.5"
          >
            <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#AA2022] text-white text-xs font-bold mr-2 shrink-0">
              1
            </span>
            <span>Child&apos;s name</span>
            <span className="ml-1.5 font-normal text-xs sm:text-sm text-[#6d6258]">(e.g., Noah)</span>
          </label>
          <input
            type="text"
            id="name"
            name="childName"
            maxLength={18}
            autoComplete="off"
            enterKeyHint="next"
            placeholder="e.g., Noah"
            value={nameValue}
            onChange={(e) => onNameChange(e.target.value)}
            className="w-full text-base sm:text-lg px-3.5 py-2.5 border-2 border-[#e0cfa8] rounded-[10px] bg-[#fffdf7] text-[#2D2621] font-normal not-italic placeholder:text-neutral-400 placeholder:italic focus:outline-none focus:border-[#C49634]"
          />
        </div>

        <fieldset className="mt-4">
          <legend className="flex items-center font-bold text-[#1C4D34] text-sm sm:text-base mb-2.5">
            <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#AA2022] text-white text-xs font-bold mr-2 shrink-0">
              2
            </span>
            Choose who looks most like your child or grandchild
          </legend>

          {/* Boy / Girl Toggle */}
          <div role="group" aria-label="Choose Boy or Girl" className="grid grid-cols-2 gap-2.5 mb-3">
            {(["boy", "girl"] as const).map((gender) => {
              const isActive = selectedGender === gender;
              return (
                <button
                  key={gender}
                  type="button"
                  onClick={() => handleGenderSelect(gender)}
                  aria-pressed={isActive}
                  className={`py-2.5 px-4 rounded-full font-bold text-sm sm:text-base border-2 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1C4D34] border-[#1C4D34] text-white shadow-sm"
                      : "bg-[#fffdf7] border-[#e0cfa8] text-[#2D2621] hover:border-[#1C4D34]/60"
                  }`}
                >
                  {gender === "boy" ? "Boy" : "Girl"}
                </button>
              );
            })}
          </div>

          {/* 6 Uniform Square (1:1) Character Cards for Selected Gender */}
          <div id="chars" className="grid grid-cols-3 gap-2 sm:gap-2.5">
            {matchingChars.map((char) => {
              const isSelected = charKey === char.key;
              return (
                <button
                  key={char.key}
                  type="button"
                  onClick={() => onCharChange(char.key)}
                  title={char.label}
                  aria-label={`${char.gender === "boy" ? "Boy" : "Girl"} · ${char.toneLabel}`}
                  aria-pressed={isSelected}
                  className={`relative flex flex-col rounded-[12px] overflow-hidden border-[3px] transition-all cursor-pointer p-0 bg-white ${
                    isSelected
                      ? "border-[#AA2022] ring-[3px] ring-[#F4CD6E] bg-[#fffaf0]"
                      : "border-[#ead9b5] hover:border-[#C49634]"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-full bg-[#AA2022] text-white shadow flex items-center justify-center"
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                  <div className="w-full aspect-square overflow-hidden bg-[#FDF6EC]">
                    <img
                      src={char.thumb}
                      alt={char.toneLabel}
                      width={240}
                      height={240}
                      className="w-full h-full object-cover object-top block"
                    />
                  </div>
                  <span
                    className={`w-full flex-1 flex items-center justify-center py-1.5 px-1 text-[10.5px] sm:text-xs font-bold text-center leading-tight ${
                      isSelected ? "bg-[#AA2022] text-white" : "bg-[#FBF5E6] text-[#2D2621]"
                    }`}
                  >
                    {char.toneLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-4">
          <label
            htmlFor="from"
            className="flex items-center flex-wrap font-bold text-[#1C4D34] text-sm sm:text-base mb-1.5"
          >
            <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#AA2022] text-white text-xs font-bold mr-2 shrink-0">
              3
            </span>
            <span>Who is it from?</span>
            <span className="ml-1.5 font-normal text-xs sm:text-sm text-[#6d6258]">
              (optional — e.g., Love, Grandma &amp; Grandpa)
            </span>
          </label>
          <input
            type="text"
            id="from"
            name="dedicationFrom"
            maxLength={60}
            enterKeyHint="done"
            placeholder="e.g., Love, Grandma & Grandpa"
            value={fromValue}
            onChange={(e) => onFromChange(e.target.value)}
            className="w-full text-base sm:text-lg px-3.5 py-2.5 border-2 border-[#e0cfa8] rounded-[10px] bg-[#fffdf7] text-[#2D2621] font-normal not-italic placeholder:text-neutral-400 placeholder:italic focus:outline-none focus:border-[#C49634]"
          />
        </div>

        {/* Live Book Cover & Pages Preview inside card (right above CTA) */}
        <div
          aria-live="polite"
          className="mt-4 rounded-xl border border-[#ead9b5] bg-[#FBF5E6]/85 p-3 sm:p-3.5"
        >
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C4D34] mb-2">
            <span className="w-2 h-2 rounded-full bg-[#1C4D34]" aria-hidden="true" />
            <span>Live Preview — updates as you type</span>
          </div>

          <div
            role="tablist"
            aria-label="Live book preview tabs"
            className="grid grid-cols-3 gap-1.5 mb-3"
          >
            {(
              [
                { id: "cover", label: "Book Cover" },
                { id: "dedication", label: "Dedication" },
                { id: "page1", label: "Story Page 1" },
              ] as const
            ).map((tab) => {
              const isTabActive = previewTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isTabActive}
                  onClick={() => setPreviewTab(tab.id)}
                  className={`py-1.5 px-2 rounded-lg text-[11px] sm:text-xs font-bold border transition-colors cursor-pointer ${
                    isTabActive
                      ? "bg-[#1C4D34] border-[#1C4D34] text-white"
                      : "bg-white border-[#ead9b5] text-[#2D2621] hover:border-[#C49634]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {selectedChar && previewTab === "cover" && (
            <div className="w-[164px] sm:w-[180px] mx-auto xmas-cover-wrap">
              <div className="xmas-cover xmas-cover-compact">
                <img
                  src={selectedChar.cover}
                  alt={`Live cover preview: The Night ${formattedDisplayName} Saved Christmas`}
                  width={360}
                  height={480}
                  className="w-full h-full object-cover block"
                />
                <div className="xmas-cover-title">
                  <span className="block xmas-cover-t1">The Night </span>
                  <span
                    className={`block xmas-cover-nm ${isLongName ? "xmas-cover-nm-long" : ""}`}
                  >
                    {formattedDisplayName}
                  </span>
                  <span className="block xmas-cover-t2"> Saved Christmas</span>
                </div>
              </div>
            </div>
          )}

          {selectedChar && previewTab === "dedication" && (
            <div className="w-[210px] sm:w-[232px] mx-auto aspect-[3/4] rounded-r-xl rounded-l-md bg-gradient-to-b from-[#FFFDF7] via-[#FBF4E2] to-[#F6EBD2] border border-[#C49634]/80 p-1.5 shadow-[0_10px_26px_rgba(45,38,33,0.16),-3px_0_0_#D8C393]">
              <div className="relative w-full h-full rounded-lg border border-[#C49634]/55 px-3 py-3.5 flex flex-col items-center justify-between text-center">
                {/* Discreet corner Christmas stars */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-2 text-[9px] leading-none text-[#C49634]/80"
                >
                  ✦
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 right-2 text-[9px] leading-none text-[#C49634]/80"
                >
                  ✦
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-2 text-[9px] leading-none text-[#C49634]/80"
                >
                  ✦
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 right-2 text-[9px] leading-none text-[#C49634]/80"
                >
                  ✦
                </span>

                {/* Circular gold-framed portrait */}
                <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full overflow-hidden border-[2.5px] border-[#C49634] ring-2 ring-[#F4CD6E]/60 shadow-[0_4px_12px_rgba(120,85,20,0.22)] shrink-0 bg-[#FFFDF7]">
                  <img
                    src={selectedChar.thumb}
                    alt={selectedChar.toneLabel}
                    width={96}
                    height={96}
                    className="w-full h-full aspect-square object-cover object-top block"
                  />
                </div>

                {/* Editorial typography block */}
                <div className="w-full flex flex-col items-center">
                  <p className="font-serif italic text-[11px] text-[#5b5045] tracking-wide m-0">
                    This book was made especially for
                  </p>
                  <p className="font-heading text-2xl sm:text-[26px] text-[#AA2022] leading-tight mt-0.5 truncate max-w-[180px]">
                    {formattedDisplayName}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-[#1C4D34]/80 mt-1">
                    Christmas 2026
                  </p>
                </div>

                {/* Ornamental gold separator */}
                <div aria-hidden="true" className="flex items-center justify-center gap-2 w-full">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C49634]/80" />
                  <span className="text-[10px] leading-none text-[#C49634]">✦</span>
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C49634]/80" />
                </div>

                {/* Elegant italic dedication */}
                <p className="font-serif italic text-xs sm:text-[13px] text-[#1C4D34] leading-snug break-words line-clamp-2 max-w-[185px]">
                  {trimmedFrom.length > 0 ? trimmedFrom : "Love, Grandma & Grandpa"}
                </p>
              </div>
            </div>
          )}

          {selectedChar && previewTab === "page1" && (
            <div className="max-w-[260px] mx-auto rounded-xl bg-white border border-[#C49634]/60 overflow-hidden shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden border-b-2 border-[#C49634]">
                <img
                  src={selectedChar.scene1}
                  alt={`${displayName} looking out the snowy Christmas Eve window`}
                  width={360}
                  height={270}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="p-2.5 text-center bg-[#FBF5E6]">
                <p className="font-heading text-sm text-[#AA2022] mb-1">{STORY_PAGE_ONE.title}</p>
                <p className="text-[11px] text-[#2D2621] leading-snug">{pageOneText}</p>
              </div>
            </div>
          )}

          {/* Individual Gabi Sample Portraits (1:1 aspect-square) */}
          <div className="mt-3 pt-2.5 border-t border-[#ead9b5]">
            <p className="text-[11px] font-bold text-[#1C4D34] text-center mb-1.5">
              Custom Character Keepsake Styles
            </p>
            <div className="grid grid-cols-3 gap-2">
              {GABI_INDIVIDUAL_PORTRAITS.map((portrait) => (
                <div
                  key={portrait.id}
                  className="w-full aspect-square rounded-lg overflow-hidden border border-[#ead9b5] bg-white"
                >
                  <img
                    src={portrait.src}
                    alt={portrait.alt}
                    width={160}
                    height={160}
                    loading="lazy"
                    className="w-full h-full aspect-square object-cover block"
                  />
                </div>
              ))}
            </div>
          </div>

          <p className="mt-2.5 text-center text-xs sm:text-[13px] text-[#5b5045] break-words">
            <span className="font-bold text-[#1C4D34]">Dedication:</span>{" "}
            {trimmedFrom.length > 0 ? (
              <span className="text-[#2D2621] italic">{trimmedFrom}</span>
            ) : (
              <span className="text-[#8b7e72] italic">e.g., Love, Grandma &amp; Grandpa</span>
            )}
          </p>
        </div>

        {/* Primary CTA Button (#AA2022, full width) */}
        <a
          id="cta"
          href={WHOP_CHECKOUT_URL}
          onClick={onCheckoutClick}
          aria-disabled={checkoutPending}
          aria-busy={checkoutPending}
          className="mt-4 block w-full text-center rounded-xl bg-[#AA2022] hover:bg-[#8E191B] text-white font-bold text-base sm:text-lg py-3.5 px-5 shadow-[0_5px_0_#7A1517] active:translate-y-0.5 transition-all no-underline"
        >
          {checkoutPending ? "Opening secure checkout…" : ctaLabel}
        </a>

        {checkoutError && <p role="alert" className="text-destructive text-sm mt-2">{checkoutError}</p>}

        {/* Trust row under CTA */}
        <p className="mt-3 text-center text-xs sm:text-[13px] text-[#5b5045]">
          Instant PDF download · Print at home or read on a tablet · 15-day money-back guarantee
        </p>
      </form>

      {/* 3 Short Benefit Bullets (exact cloned intro bullets spot) */}
      <ul className="mt-6 space-y-2.5 text-[15px] text-[#2D2621] mb-5">
        {BENEFIT_BULLETS.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5">
            <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1C4D34] text-white inline-flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Cloned Product Accordions using native <details> */}
      <div className="space-y-2">
        <details
          open
          className="offer-accordion rounded-md border border-[#ead9b5] bg-white p-4 sm:p-5"
        >
          <summary className="flex items-center justify-between gap-4 text-lg sm:text-xl font-bold text-[#1C4D34]">
            <span>What&apos;s Included in Your Christmas Bundle</span>
            <ChevronDown className="w-5 h-5 shrink-0 text-[#AA2022]" aria-hidden="true" />
          </summary>
          <div className="mt-4 pt-4 border-t border-[#ead9b5] text-sm sm:text-base text-[#2D2621] space-y-3">
            <ul className="space-y-3">
              {INCLUDED_CARDS.map((card) => (
                <li key={card.title} className="flex items-start gap-3">
                  <img
                    src={card.image}
                    alt={card.alt}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="w-14 h-14 rounded-md object-cover border border-[#ead9b5] shrink-0"
                  />
                  <div>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wide text-white mb-1 ${
                        card.isMain ? "bg-[#AA2022]" : "bg-[#1C4D34]"
                      }`}
                    >
                      {card.badge}
                    </span>
                    <strong className="text-[#1C4D34] block">{card.title}</strong>
                    <span className="text-sm text-[#2D2621]">{card.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </details>

        <details className="offer-accordion rounded-md border border-[#ead9b5] bg-white p-4 sm:p-5">
          <summary className="flex items-center justify-between gap-4 text-lg sm:text-xl font-bold text-[#1C4D34]">
            <span>Ready in 3 Simple Steps</span>
            <ChevronDown className="w-5 h-5 shrink-0 text-[#AA2022]" aria-hidden="true" />
          </summary>
          <div className="mt-4 pt-4 border-t border-[#ead9b5] text-sm sm:text-base text-[#2D2621]">
            <ol className="space-y-2.5 list-decimal pl-5">
              {HOW_IT_WORKS_STEPS.map((s) => (
                <li key={s.step}>
                  <strong className="text-[#1C4D34]">{s.title}</strong> — {s.description}
                </li>
              ))}
            </ol>
          </div>
        </details>

        <details className="offer-accordion rounded-md border border-[#ead9b5] bg-white p-4 sm:p-5">
          <summary className="flex items-center justify-between gap-4 text-lg sm:text-xl font-bold text-[#1C4D34]">
            <span>Why Families Love Giving It</span>
            <ChevronDown className="w-5 h-5 shrink-0 text-[#AA2022]" aria-hidden="true" />
          </summary>
          <div className="mt-4 pt-4 border-t border-[#ead9b5] text-sm sm:text-base text-[#2D2621]">
            <ul className="list-disc pl-5 space-y-2">
              {FAMILY_LOVE_POINTS.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </div>
  );
}
