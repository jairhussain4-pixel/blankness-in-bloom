import { WHOP_CHECKOUT_URL } from "@/data/christmas-offer";

interface StickyMobileCtaProps {
  rawName: string;
  displayName: string;
  onSaveState: () => void;
}

export function StickyMobileCta({
  rawName,
  displayName,
  onSaveState,
}: StickyMobileCtaProps) {
  const hasEnteredName = rawName.trim().length > 0;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasEnteredName) {
      e.preventDefault();
      const personalizer = document.getElementById("personalizer");
      personalizer?.scrollIntoView({ behavior: "smooth", block: "start" });
      const nameInput = document.getElementById("name");
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
      return;
    }

    onSaveState();
    if (WHOP_CHECKOUT_URL.startsWith("http")) {
      e.preventDefault();
      window.location.href = WHOP_CHECKOUT_URL;
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FBF5E6]/95 backdrop-blur-sm border-t border-[#C49634]/40 px-4 py-2.5 shadow-[0_-6px_20px_rgba(45,38,33,0.12)]">
      <a
        href={hasEnteredName ? WHOP_CHECKOUT_URL : "#personalizer"}
        onClick={handleClick}
        className="xmas-cta block w-full text-center font-bold text-base py-3 px-4 rounded-xl no-underline"
      >
        Get {displayName}&apos;s Book — $17
      </a>
    </div>
  );
}
