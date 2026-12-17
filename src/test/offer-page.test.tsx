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

describe("Cloned offer gallery slides and certificate", () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it("has the 5 real rendered gallery slide files and certificate image in public/img", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    expect(fs.existsSync(path.join(publicDir, "book.js"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "download.html"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "vendor", "jspdf.umd.min.js"))).toBe(true);

    expect(GALLERY_SLIDES.map((s) => s.src)).toEqual([
      "/img/slide-1-cover-noah.jpg",
      "/img/slide-2-story-page-noah.jpg",
      "/img/slide-3-story-page-girl.jpg",
      "/img/slide-4-coloring-page-noah.jpg",
      "/img/slide-5-certificate-ready.jpg",
    ]);

    for (const slide of GALLERY_SLIDES) {
      expect(fs.existsSync(path.join(publicDir, slide.src))).toBe(true);
    }

    for (const char of CHARACTERS) {
      expect(fs.existsSync(path.join(publicDir, char.thumb))).toBe(true);
    }

    expect(INCLUDED_CARDS[2]?.image).toBe("/img/slide-5-certificate-ready.jpg");
  });

  it("switches all 5 gallery slides and updates CTA + localStorage state", () => {
    render(<ClonedOfferHarness />);

    expect(screen.getByText("1 / 5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Select preview: Certificate/i }));
    expect(screen.getByText("5 / 5")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Child's name/i), { target: { value: "Sophia" } });
    fireEvent.click(screen.getByRole("button", { name: /Girl · light skin, golden-brown hair/i }));

    expect(
      screen.getByRole("link", { name: /Get Sophia's Christmas Book — \$17/i }),
    ).toBeInTheDocument();
    expect(loadBookState()).toMatchObject({ name: "Sophia", char: "girl-light" });
  });
});
