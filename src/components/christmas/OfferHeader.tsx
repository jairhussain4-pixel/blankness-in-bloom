import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";

interface OfferHeaderProps {
  displayName: string;
}

const NAV_LINKS = [
  { label: "Live Preview", href: "#preview" },
  { label: "Personalize", href: "#personalizer" },
  { label: "What's Included", href: "#included" },
  { label: "Peek Inside", href: "#peek-inside" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

export function OfferHeader({ displayName }: OfferHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF5E6]/95 backdrop-blur-sm border-b border-[#C49634]/30">
      {/* Top Announcement Bar */}
      <div className="bg-[#1C4D34] text-white px-4 py-2 text-center text-xs sm:text-sm font-normal tracking-wide">
        Instant digital PDF download · Ready in 2 minutes · No shipping wait
      </div>

      {/* Main Nav Row */}
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-[#1C4D34] hover:opacity-90 transition-opacity"
        >
          <Sparkles className="w-5 h-5 text-[#C49634] shrink-0" aria-hidden="true" />
          <span className="font-heading text-lg sm:text-xl leading-none">
            The Night <span className="text-[#AA2022]">{displayName}</span> Saved Christmas
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-bold text-[#2D2621]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#AA2022] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          className="md:hidden p-2 -mr-2 text-[#1C4D34] hover:text-[#AA2022]"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#C49634]/30 bg-[#FBF5E6] px-4 py-3 space-y-1 text-sm font-bold text-[#2D2621]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 hover:text-[#AA2022]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
