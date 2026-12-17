import { useState } from "react";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";

interface OfferHeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const GRADE_LINKS = [
  { label: "Preschool", href: "#included" },
  { label: "Kindergarten", href: "#included" },
  { label: "1st Grade", href: "#included" },
  { label: "2nd Grade", href: "#included" },
  { label: "3rd Grade", href: "#included" },
  { label: "4th Grade+", href: "#included" },
];

const SUBJECT_LINKS = [
  { label: "SOR Aligned", href: "#included" },
  { label: "ELA (Reading, Writing, Grammar)", href: "#included" },
  { label: "Math", href: "#fbt" },
  { label: "Writing", href: "#included" },
  { label: "Social Studies", href: "#included" },
  { label: "SEL", href: "#included" },
];

const TYPE_LINKS = [
  { label: "Worksheets", href: "#sneak-peek" },
  { label: "Printables", href: "#sneak-peek" },
  { label: "Centers", href: "#sneak-peek" },
  { label: "Task Cards", href: "#sneak-peek" },
  { label: "Digital", href: "#bonus-video" },
  { label: "Decor", href: "#included" },
];

export function OfferHeader({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
}: OfferHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-black/10">
      {/* Announcement Bar */}
      <div className="bg-black text-white px-4 py-1.5 flex items-center justify-center gap-3 text-xs sm:text-[15px]">
        <img
          src="/images/brand/announcement-icon.png"
          alt=""
          width={24}
          height={32}
          className="w-5 h-7 object-contain shrink-0"
        />
        <p className="m-0 font-normal leading-snug text-center">
          All our products are digital downloads! We do not mail physical products.
        </p>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Mobile menu button + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="lg:hidden p-2 -ml-2 text-neutral-800 hover:text-[#ff499b]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <a href="#top" className="flex items-center shrink-0" aria-label="My Nerdy Teacher home">
            <img
              src="/images/brand/logo-desktop.png"
              alt="My Nerdy Teacher"
              width={250}
              height={88}
              className="hidden sm:block h-11 w-auto object-contain"
            />
            <img
              src="/images/brand/logo-mobile.jpg"
              alt="My Nerdy Teacher"
              width={40}
              height={62}
              className="sm:hidden h-10 w-auto object-contain rounded"
            />
          </a>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 text-[14px] font-medium text-[#3d4246]">
          <a href="#top" className="hover:text-[#ff499b] transition-colors">
            Home
          </a>
          <a href="#included" className="hover:text-[#ff499b] transition-colors">
            Catalog
          </a>
          <a href="#fbt" className="hover:text-[#ff499b] transition-colors">
            Endless Bundles
          </a>
          <a href="#buy-3-get-1" className="hover:text-[#ff499b] transition-colors">
            Buy 3 Get 1 FREE
          </a>

          {[
            { name: "Grade", items: GRADE_LINKS },
            { name: "Subject", items: SUBJECT_LINKS },
            { name: "Type", items: TYPE_LINKS },
          ].map((menu) => (
            <div
              key={menu.name}
              className="relative"
              onMouseEnter={() => setOpenDropdown(menu.name)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 hover:text-[#ff499b] transition-colors py-2"
                aria-expanded={openDropdown === menu.name}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === menu.name ? null : menu.name))
                }
              >
                {menu.name}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {openDropdown === menu.name && (
                <ul className="absolute left-0 top-full w-56 bg-white border border-black/10 rounded-md shadow-lg py-2 z-50">
                  {menu.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2 text-sm text-neutral-700 hover:bg-[#ff499b]/10 hover:text-[#d72575]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <a
            href="#ugc-videos"
            className="hover:text-[#ff499b] transition-colors"
          >
            Video Previews
          </a>
          <a
            href="#reviews"
            className="hover:text-[#ff499b] transition-colors"
          >
            Reviews (1,058)
          </a>
        </nav>

        {/* Actions: Search & Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2 text-neutral-700 hover:text-[#ff499b] transition-colors"
            aria-label="Search page sections"
            aria-expanded={searchOpen}
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 px-3 py-2 rounded-md border border-black/10 hover:border-[#ff499b] text-neutral-900 hover:text-[#d72575] transition-colors"
            aria-label={`Open cart (${cartCount} items)`}
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline text-sm font-semibold">Cart</span>
            <span className="min-w-5 h-5 px-1.5 rounded-full bg-[#ff499b] text-white text-xs font-bold inline-flex items-center justify-center">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Filter Bar */}
      {searchOpen && (
        <div className="border-t border-black/10 bg-[#f9f9f9] px-4 py-3">
          <div className="max-w-[760px] mx-auto">
            <search>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-2"
              >
                <label htmlFor="offer-search-input" className="sr-only">
                  Search bundle details, FAQs, or reviews
                </label>
                <input
                  id="offer-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search reviews or FAQs (e.g. PDF, prek, centers)..."
                  className="flex-1 h-10 px-3 rounded-md border border-black/15 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#ff499b]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    className="px-3 h-10 text-xs font-semibold text-neutral-600 hover:text-black"
                  >
                    Clear
                  </button>
                )}
              </form>
            </search>
          </div>
        </div>
      )}

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-black/10 bg-white px-4 py-4 space-y-2 text-sm font-medium"
        >
          <a href="#top" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            The Ultimate Alphabet Bundle
          </a>
          <a href="#fbt" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Frequently Bought Together
          </a>
          <a href="#included" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            What Is Included
          </a>
          <a href="#ugc-videos" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Video Previews
          </a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Frequently Asked Questions
          </a>
          <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="block py-2">
            Customer Reviews (1,058)
          </a>
        </nav>
      )}
    </header>
  );
}
