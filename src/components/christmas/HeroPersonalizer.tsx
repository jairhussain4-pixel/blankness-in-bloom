import {
  BookOpen,
  Check,
  Clock,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import {
  BENEFIT_BULLETS,
  CHARACTERS,
  FEATURE_PILLS,
  WHOP_CHECKOUT_URL,
  type CharacterKey,
} from "@/data/christmas-offer";

interface HeroPersonalizerProps {
  nameValue: string;
  displayName: string;
  charKey: CharacterKey;
  fromValue: string;
  onNameChange: (value: string) => void;
  onCharChange: (char: CharacterKey) => void;
  onFromChange: (value: string) => void;
  onCheckoutClick: () => void;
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

export function HeroPersonalizer({
  nameValue,
  displayName,
  charKey,
  fromValue,
  onNameChange,
  onCharChange,
  onFromChange,
  onCheckoutClick,
}: HeroPersonalizerProps) {
  return (
    <div className="flex flex-col">
      <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C4D34] mb-2">
        <Sparkles className="w-4 h-4 text-[#C49634]" aria-hidden="true" />
        <span>Personalized Digital Christmas Bundle · Ages 3–8</span>
      </div>

      <h1 className="font-heading text-[30px] sm:text-[38px] leading-[1.15] text-[#1C4D34]">
        The Night {displayName} Saved Christmas — Personalized Christmas Storybook
      </h1>

      <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-[#2D2621]">
        Put Your Child or Grandchild Inside Their Own Christmas Story — Ready to Print in 2
        Minutes.
      </p>

      {/* Single Clean Price */}
      <div className="mt-4 flex items-baseline gap-3">
        <span className="font-heading text-3xl sm:text-4xl text-[#AA2022]">$17</span>
        <span className="text-sm font-bold text-[#1C4D34]">
          Complete 3-PDF Bundle · Instant Download
        </span>
      </div>

      {/* 3 Short Benefit Bullets */}
      <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-[#2D2621]">
        {BENEFIT_BULLETS.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2.5">
            <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1C4D34] text-white inline-flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* 3-Step Live Personalizer Card */}
      <form
        id="personalizer"
        onSubmit={(e) => e.preventDefault()}
        className="mt-6 bg-white border border-[#ead9b5] rounded-2xl p-5 shadow-[0_6px_24px_rgba(60,40,10,0.07)]"
        aria-label="Personalize your Christmas storybook"
      >
        {/* Step 1: Child's name */}
        <div>
          <label
            htmlFor="name"
            className="flex items-center font-bold text-[#1C4D34] text-base mb-1.5"
          >
            <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#AA2022] text-white text-xs font-bold mr-2 shrink-0">
              1
            </span>
            Child&apos;s name
          </label>
          <input
            type="text"
            id="name"
            name="childName"
            maxLength={18}
            autoComplete="off"
            enterKeyHint="next"
            placeholder="e.g. Noah"
            value={nameValue}
            onChange={(e) => onNameChange(e.target.value)}
            className="w-full text-lg px-3.5 py-2.5 border-2 border-[#e0cfa8] rounded-[10px] bg-[#fffdf7] text-[#2D2621] focus:outline-none focus:border-[#C49634]"
          />
        </div>

        {/* Step 2: Character picker */}
        <fieldset className="mt-4">
          <legend className="flex items-center font-bold text-[#1C4D34] text-base mb-2">
            <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#AA2022] text-white text-xs font-bold mr-2 shrink-0">
              2
            </span>
            Pick the character that looks most like them
          </legend>
          <div id="chars" className="grid grid-cols-4 gap-2.5">
            {CHARACTERS.map((char) => {
              const isSelected = charKey === char.key;
              return (
                <button
                  key={char.key}
                  type="button"
                  onClick={() => onCharChange(char.key)}
                  title={char.label}
                  aria-label={char.label}
                  aria-pressed={isSelected}
                  className={`relative aspect-square rounded-[14px] overflow-hidden border-[3px] transition-all cursor-pointer p-0 bg-white ${
                    isSelected
                      ? "border-[#AA2022] ring-[3px] ring-[#F4CD6E]"
                      : "border-[#ead9b5] hover:border-[#C49634]"
                  }`}
                >
                  <img
                    src={char.thumb}
                    alt={char.label}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover block"
                  />
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Step 3: Who is it from */}
        <div className="mt-4">
          <label
            htmlFor="from"
            className="flex items-center flex-wrap font-bold text-[#1C4D34] text-base mb-1.5"
          >
            <span className="inline-grid place-items-center w-6 h-6 rounded-full bg-[#AA2022] text-white text-xs font-bold mr-2 shrink-0">
              3
            </span>
            Who is it from?
            <span className="ml-1.5 font-normal text-sm text-[#6d6258]">(optional)</span>
          </label>
          <input
            type="text"
            id="from"
            name="dedicationFrom"
            maxLength={60}
            enterKeyHint="done"
            placeholder="Love, Grandma & Grandpa"
            value={fromValue}
            onChange={(e) => onFromChange(e.target.value)}
            className="w-full text-lg px-3.5 py-2.5 border-2 border-[#e0cfa8] rounded-[10px] bg-[#fffdf7] text-[#2D2621] focus:outline-none focus:border-[#C49634]"
          />
        </div>

        {/* Primary CTA */}
        <a
          id="cta"
          href={WHOP_CHECKOUT_URL}
          onClick={(e) => {
            onCheckoutClick();
            if (WHOP_CHECKOUT_URL.startsWith("http")) {
              e.preventDefault();
              window.location.href = WHOP_CHECKOUT_URL;
            }
          }}
          className="xmas-cta mt-5 block w-full text-center font-bold text-lg sm:text-xl py-4 px-5 rounded-xl no-underline"
        >
          Get {displayName}&apos;s Christmas Book — $17
        </a>

        {/* Trust Row */}
        <p className="mt-3 text-center text-xs sm:text-[13.5px] text-[#5b5045]">
          Instant PDF download · Print at home or read on a tablet · 15-day money-back guarantee
        </p>
      </form>

      {/* Clean Icon Strip */}
      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 bg-white/75 border border-[#ead9b5] rounded-xl p-4">
        {FEATURE_PILLS.map((feat) => (
          <div key={feat.id} className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2D2621]">
            <FeatureIcon id={feat.id} />
            <span>{feat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
