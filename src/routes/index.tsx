import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { CartDrawer, type CartItem } from "@/components/offer/CartDrawer";
import { OfferFooter } from "@/components/offer/OfferFooter";
import { OfferHeader } from "@/components/offer/OfferHeader";
import { OfferMarquee } from "@/components/offer/OfferMarquee";
import { OfferTestimonialsFaqReviews } from "@/components/offer/OfferTestimonialsFaqReviews";
import { ProductBuyBox } from "@/components/offer/ProductBuyBox";
import { ProductGallery } from "@/components/offer/ProductGallery";
import { UgcVideoGallery } from "@/components/offer/UgcVideoGallery";
import {
  HERO_TESTIMONIAL,
  PRODUCT_INFO,
  type FbtBundleItem,
} from "@/data/offer-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Ultimate Alphabet Bundle | My Nerdy Teacher" },
      {
        name: "description",
        content:
          "Grab The Ultimate Alphabet Bundle for just $19 ($150 value). Letter recognition, tracing, handwriting, phonics, printable & digital centers.",
      },
      { property: "og:title", content: "The Ultimate Alphabet Bundle" },
      {
        property: "og:description",
        content:
          "Classroom-tested by over 20,000 teachers. Save $131 today (87% OFF) with instant digital download.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: AlphabetOfferPage,
});

function AlphabetOfferPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const addItemToCart = (item: Omit<CartItem, "quantity">) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleAddMainBundle = () => {
    addItemToCart({
      id: PRODUCT_INFO.id,
      title: PRODUCT_INFO.title,
      priceCents: PRODUCT_INFO.priceCents,
      compareAtPriceCents: PRODUCT_INFO.compareAtPriceCents,
      image: "/images/gallery/slide-01.png",
    });
    setCartOpen(true);
  };

  const handleAddFbtBundles = (items: FbtBundleItem[]) => {
    const applyDiscount = items.length === 3;
    for (const item of items) {
      const priceCents = applyDiscount ? Math.round(item.priceCents * 0.85) : item.priceCents;
      addItemToCart({
        id: item.id,
        title: item.title,
        priceCents,
        compareAtPriceCents: item.compareAtPriceCents,
        image: item.image,
      });
    }
    setCartOpen(true);
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemove = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotalCents = cartItems.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0,
  );

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-neutral-900">
      <OfferHeader
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main id="MainContent" className="flex-1">
        {/* Top Marquee */}
        <OfferMarquee compact />

        {/* Product Hero Section */}
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12 items-start">
            {/* Left Column: Mobile Header + 51-Slide Gallery + 4 UGC Videos */}
            <div>
              {/* Mobile Title & Quick Quote */}
              <div className="md:hidden mb-3">
                <h1 className="text-[22px] font-bold leading-snug text-neutral-900">
                  {PRODUCT_INFO.title}
                </h1>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 mt-1 mb-2 text-sm text-[#626262]"
                >
                  <Star className="w-4 h-4 fill-[#f7931a] text-[#f7931a]" />
                  <strong className="text-neutral-900">{PRODUCT_INFO.rating}</strong>
                  <span>({PRODUCT_INFO.reviewCount} Reviews)</span>
                </a>
                <p className="rounded bg-[#f7931a]/10 px-3 py-1.5 text-sm text-[#626262] truncate">
                  {HERO_TESTIMONIAL.quote}
                </p>
              </div>

              <ProductGallery />
              <UgcVideoGallery />
            </div>

            {/* Right Column: Buy Box + Free Gifts + FBT + Accordions */}
            <ProductBuyBox
              cartSubtotalCents={cartSubtotalCents}
              onAddMainBundle={handleAddMainBundle}
              onAddFbtBundles={handleAddFbtBundles}
            />
          </div>
        </section>

        {/* Bottom Marquee */}
        <OfferMarquee />

        {/* Testimonials, FAQ, and Customer Reviews */}
        <OfferTestimonialsFaqReviews searchQuery={searchQuery} />
      </main>

      <OfferFooter />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCartItems([])}
      />
    </div>
  );
}
