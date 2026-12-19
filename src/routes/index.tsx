import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CustomerFeedbackSection } from "@/components/offer/CustomerFeedbackSection";
import { OfferFooter } from "@/components/offer/OfferFooter";
import { OfferHeader } from "@/components/offer/OfferHeader";
import { OfferMarquee } from "@/components/offer/OfferMarquee";
import { OfferTestimonialsFaqReviews } from "@/components/offer/OfferTestimonialsFaqReviews";
import { ProductBuyBox } from "@/components/offer/ProductBuyBox";
import { ProductGallery } from "@/components/offer/ProductGallery";
import { StoryVideoCarousel } from "@/components/offer/StoryVideoCarousel";
import { useBookCheckout } from "@/hooks/use-book-checkout";
import {
  INITIAL_FORM_STATE,
  WHOP_CHECKOUT_URL,
  cleanChildName,
  loadBookState,
  sanitizeChildName,
  saveBookState,
  type BookState,
  type CharacterKey,
} from "@/data/offer-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Night Your Child Saved Christmas — Personalized Storybook" },
      {
        name: "description",
        content:
          "Put Your Child or Grandchild Inside Their Own Christmas Story — Ready to Print in 2 Minutes. Personalized Storybook + Coloring Book + Santa's Helper Certificate ($17).",
      },
      { property: "og:title", content: "The Night Your Child Saved Christmas" },
      {
        property: "og:description",
        content:
          "Instant PDF download: personalized Christmas storybook, matching coloring book, and Santa's Helper certificate for $17.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChristmasOfferPage,
});

function ChristmasOfferPage() {
  const [bookState, setBookState] = useState<BookState>(INITIAL_FORM_STATE);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    setBookState(loadBookState());
  }, []);

  // Fast Refresh can briefly restore an empty state while replacing this route.
  const currentBookState = bookState ?? INITIAL_FORM_STATE;
  const checkout = useBookCheckout(currentBookState);
  const hasEnteredName = sanitizeChildName(currentBookState.name).length > 0;
  const displayName = cleanChildName(currentBookState.name);

  const updateBookState = (patch: Partial<BookState>) => {
    setBookState((prev) => {
      const next = { ...INITIAL_FORM_STATE, ...prev, ...patch };
      saveBookState(next);
      return next;
    });
  };

  const handleNameChange = (name: string) => {
    updateBookState({ name });
  };

  const handleCharChange = (char: CharacterKey) => {
    updateBookState({ char });
  };

  const handleFromChange = (from: string) => {
    updateBookState({ from });
  };

  const handlePersist = () => {
    saveBookState(currentBookState);
  };

  const handleStickyMobileClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!hasEnteredName) {
      e.preventDefault();
      const el = document.getElementById("personalizer");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      const input = document.getElementById("name");
      if (input instanceof HTMLInputElement) {
        input.focus({ preventScroll: true });
      }
      return;
    }

    e.preventDefault();
    handlePersist();
    checkout.start(e.currentTarget).catch(() => undefined);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FBF5E6] text-[#2D2621]">
      <OfferHeader />

      <main id="MainContent" className="flex-1">
        {/* Top Marquee */}
        <OfferMarquee compact />

        {/* 2-Column Product Hero Section (exact cloned grid & spacing) */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-start">
            {/* Left Column: Mobile Header + 8-Slide Gallery + 5 Vertical Videos + Customer Feedback */}
            <div className="min-w-0">
              <div className="md:hidden mb-3">
                <h1 className="font-heading text-[21px] font-normal leading-snug text-[#1C4D34]">
                  The Night {displayName} Saved Christmas — Personalized Storybook Bundle
                </h1>
              </div>

              <ProductGallery
                activeIndex={galleryIndex}
                onSelectIndex={setGalleryIndex}
              />

              <CustomerFeedbackSection />
              <StoryVideoCarousel />
            </div>

            {/* Right Column: Buy Box + 3-Step Personalizer + CTA + Accordions */}
            <ProductBuyBox
              nameValue={currentBookState.name}
              displayName={displayName}
              hasCustomName={hasEnteredName}
              charKey={currentBookState.char}
              fromValue={currentBookState.from}
              onNameChange={handleNameChange}
              onCharChange={handleCharChange}
              onFromChange={handleFromChange}
              onCheckoutClick={(event) => {
                event.preventDefault();
                handlePersist();
                checkout.start(event.currentTarget).catch(() => undefined);
              }}
              checkoutPending={checkout.pending}
              checkoutError={checkout.error}
            />
          </div>
        </section>

        {/* Bottom Marquee */}
        <OfferMarquee />

        {/* What's Included, Peek Inside, Steps, Why Families Love, Guarantee & FAQ */}
        <OfferTestimonialsFaqReviews />
      </main>

      <OfferFooter />

      {/* Sticky Mobile CTA Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FBF5E6]/95 backdrop-blur-sm border-t border-[#C49634]/40 px-4 py-2.5 shadow-[0_-6px_20px_rgba(45,38,33,0.12)]">
        <a
          href={hasEnteredName ? WHOP_CHECKOUT_URL : "#personalizer"}
          aria-label="Buy your personalized Christmas book"
          onClick={handleStickyMobileClick}
          aria-disabled={checkout.pending}
          aria-busy={checkout.pending}
          className="block w-full text-center rounded-xl bg-[#AA2022] hover:bg-[#8E191B] text-white font-bold text-sm sm:text-base py-3 px-4 shadow-[0_4px_0_#7A1517] no-underline"
        >
          {checkout.pending ? "Opening secure checkout…" : hasEnteredName
            ? `Get ${displayName}'s Christmas Book — $17`
            : "Get Your Personalized Christmas Book — $17"}
        </a>
        {checkout.error && <p role="alert" className="text-destructive text-center text-sm">{checkout.error}</p>}
      </div>
    </div>
  );
}
