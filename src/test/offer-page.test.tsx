import fs from "node:fs";
import path from "node:path";
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { OfferTestimonialsFaqReviews } from "@/components/offer/OfferTestimonialsFaqReviews";
import { ProductBuyBox } from "@/components/offer/ProductBuyBox";
import { ProductGallery } from "@/components/offer/ProductGallery";
import {
  BOOK_DEFAULTS,
  CHARACTERS,
  GALLERY_SLIDES,
  INCLUDED_CARDS,
  cleanChildName,
  loadBookState,
  saveBookState,
} from "@/data/offer-data";

function installMemoryStorage() {
  const store = new Map<string, string>();
  const storage: Storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key) {
      return store.get(key) ?? null;
    },
    key(index) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key) {
      store.delete(key);
    },
    setItem(key, value) {
      store.set(key, value);
    },
  };
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    writable: true,
    value: storage,
  });
}

function ClonedOfferHarness() {
  const [name, setName] = React.useState(BOOK_DEFAULTS.name);
  const [char, setChar] = React.useState(BOOK_DEFAULTS.char);
  const [from, setFrom] = React.useState(BOOK_DEFAULTS.from);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const displayName = cleanChildName(name);

  return (
    <>
      <ProductGallery activeIndex={activeIndex} onSelectIndex={setActiveIndex} />
      <ProductBuyBox
        nameValue={name}
        displayName={displayName}
        charKey={char}
        fromValue={from}
        onNameChange={(val) => {
          setName(val);
          saveBookState({ name: val, char, from });
        }}
        onCharChange={(c) => {
          setChar(c);
          saveBookState({ name, char: c, from });
        }}
        onFromChange={(val) => {
          setFrom(val);
          saveBookState({ name, char, from: val });
        }}
        onCheckoutClick={() => saveBookState({ name, char, from })}
      />
      <OfferTestimonialsFaqReviews />
    </>
  );
}

describe("Cloned offer 8-slide hero gallery and bonus framing", () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it("has the 8 hero gallery slides and certificate files intact in public/", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    expect(fs.existsSync(path.join(publicDir, "book.js"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "download.html"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "vendor", "jspdf.umd.min.js"))).toBe(true);

    expect(GALLERY_SLIDES.map((s) => s.src)).toEqual([
      "/img/hero-slide-1-bundle-main.jpg",
      "/img/hero-slide-2-whats-inside.jpg",
      "/img/hero-slide-3-4-characters.jpg",
      "/img/hero-slide-4-book-in-hands.jpg",
      "/img/hero-slide-5-open-story-spread.jpg",
      "/img/hero-slide-6-coloring-in-progress.jpg",
      "/img/hero-slide-7-coloring-completed.jpg",
      "/img/hero-slide-8-certificate-and-tablet.jpg",
    ]);

    for (const slide of GALLERY_SLIDES) {
      expect(fs.existsSync(path.join(publicDir, slide.src))).toBe(true);
    }

    for (const char of CHARACTERS) {
      expect(fs.existsSync(path.join(publicDir, char.thumb))).toBe(true);
    }

    expect(INCLUDED_CARDS.map((c) => c.badge)).toEqual([
      "MAIN PRODUCT",
      "FREE BONUS #1",
      "FREE BONUS #2",
    ]);
    expect(INCLUDED_CARDS[2]?.image).toBe("/img/slide-5-certificate-ready.jpg");
  });

  it("renders 8 gallery slides, supports thumbnail clicks + swipe, and updates CTA + localStorage", () => {
    render(<ClonedOfferHarness />);

    expect(screen.getByText("1 / 8")).toBeInTheDocument();
    expect(screen.getByText("$47")).toBeInTheDocument();
    expect(screen.getByText("$17")).toBeInTheDocument();
    expect(screen.getByText(/Includes 2 Free Bonuses/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Select preview: Certificate/i }));
    expect(screen.getByText("8 / 8")).toBeInTheDocument();

    // Verify swipe left wraps 8 -> 1, swipe right goes back 1 -> 8
    const mainImage = screen.getAllByAltText(/Framed Official Santa's Helper Certificate/i)[0];
    expect(mainImage).toBeDefined();
    if (mainImage) {
      fireEvent.touchStart(mainImage, { touches: [{ clientX: 240, clientY: 120 }] });
      fireEvent.touchEnd(mainImage, { changedTouches: [{ clientX: 120, clientY: 125 }] });
    }
    expect(screen.getByText("1 / 8")).toBeInTheDocument();

    const firstSlideImage = screen.getAllByAltText(
      /The Night Noah Saved Christmas Full-Color/i,
    )[0];
    expect(firstSlideImage).toBeDefined();
    if (firstSlideImage) {
      fireEvent.touchStart(firstSlideImage, { touches: [{ clientX: 120, clientY: 120 }] });
      fireEvent.touchEnd(firstSlideImage, { changedTouches: [{ clientX: 240, clientY: 125 }] });
    }
    expect(screen.getByText("8 / 8")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Child's name/i), { target: { value: "Sophia" } });
    fireEvent.click(screen.getByRole("button", { name: /Girl · light skin, golden-brown hair/i }));

    expect(
      screen.getByRole("link", { name: /Get Sophia's Christmas Book — \$17/i }),
    ).toBeInTheDocument();
    expect(loadBookState()).toMatchObject({ name: "Sophia", char: "girl-light" });
  });
});
