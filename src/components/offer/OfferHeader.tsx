import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";

interface OfferHeaderProps {
  displayName: string;
}

export function OfferHeader({ displayName }: OfferHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF5E6] border-b border-[#C49634]/30">
      {/* Announcement Bar */}
      <div className="bg-[#1C4D34] text-white px-4 py-1.5 flex items-center justify-center gap-3 text-xs sm:text-[15px]">
        <p className="m-0 font-normal leading-snug text-center">
          Instant digital PDF download · Ready in 2 minutes · No shipping wait
        </p>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Mobile menu button + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden p-2 -ml-2 text-[#1C4D34] hover:text-[#AA2022]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <a
            href="#top"
            className="flex items-center gap-2 shrink-0 text-[#1C4D34]"
            aria-label="The Night Your Child Saved Christmas home"
          >
            <Sparkles className="w-5 h-5 text-[#C49634] shrink-0" aria-hidden="true" />
            <span className="font-heading text-lg sm:text-xl leading-none">
              The Night <span className="text-[#AA2022]">{displayName}</span> Saved Christmas
            </span>
          </a>
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 text-[14px] font-bold text-[#2D2621]"
        >
          <a href="#top" className="hover:text-[#AA2022] transition-colors">
            Preview
          </a>
          <a href="#personalizer" className="hover:text-[#AA2022] transition-colors">
            Personalize
          </a>
          <a href="#included" className="hover:text-[#AA2022] transition-colors">
            What&apos;s Included
          </a>
          <a href="#peek-inside" className="hover:text-[#AA2022] transition-colors">
            Peek Inside
          </a>
          <a href="#how-it-works" className="hover:text-[#AA2022] transition-colors">
            How It Works
          </a>
          <a href="#guarantee" className="hover:text-[#AA2022] transition-colors">
            Guarantee
          </a>
          <a href="#faq" className="hover:text-[#AA2022] transition-colors">
            FAQ
          </a>
        </nav>

        {/* Right CTA quick anchor */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#personalizer"
            className="inline-flex items-center justify-center px-3.5 py-2 rounded-md bg-[#AA2022] hover:bg-[#8E191B] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
          >
            Personalize — $17
          </a>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#C49634]/30 bg-[#FBF5E6] px-4 py-4 space-y-2 text-sm font-bold text-[#2D2621]"
        >
          <a href="#top" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Live Preview
          </a>
          <a href="#personalizer" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Personalize Book
          </a>
          <a href="#included" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            What&apos;s Included
          </a>
          <a href="#peek-inside" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Peek Inside
          </a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            How It Works
          </a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Frequently Asked Questions
          </a>
        </nav>
      )}
    </header>
  );
}
