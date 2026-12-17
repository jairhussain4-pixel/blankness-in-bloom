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
      <ProductGallery
        displayName={displayName}
        charKey={char}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
      />
      <ProductBuyBox
        nameValue={name}
        displayName={displayName}
        charKey={char}
        fromValue={from}
        onNameChange={(val) => {
          setName(val);
          saveBookState({ name: val, char, from });
          setActiveIndex(0);
        }}
        onCharChange={(c) => {
          setChar(c);
          saveBookState({ name, char: c, from });
          setActiveIndex(0);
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

describe("Cloned offer structure reskinned for Christmas storybook", () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it("keeps img/, fonts/, vendor/, book.js, and download.html intact at public root", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    expect(fs.existsSync(path.join(publicDir, "book.js"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "download.html"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "style.css"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "vendor", "jspdf.umd.min.js"))).toBe(true);

    for (const char of CHARACTERS) {
      expect(fs.existsSync(path.join(publicDir, char.cover))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, char.thumb))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, char.scene1))).toBe(true);
    }

    for (const slide of GALLERY_SLIDES) {
      expect(fs.existsSync(path.join(publicDir, slide.src))).toBe(true);
    }
  });

  it("updates live Cover, Page 1, CTA, and localStorage inside the cloned gallery & buy box", () => {
    render(<ClonedOfferHarness />);

    expect(screen.getByText("$17")).toBeInTheDocument();
    expect(screen.queryByText(/Alphabet Bundle/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/1058 Reviews/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\$150/)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Child's name/i), { target: { value: "Sophia" } });
    fireEvent.click(screen.getByRole("button", { name: /Girl · light skin, golden-brown hair/i }));

    expect(screen.getByText("Sophia")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Get Sophia's Christmas Book — \$17/i }),
    ).toBeInTheDocument();
    expect(loadBookState()).toMatchObject({ name: "Sophia", char: "girl-light" });

    fireEvent.click(screen.getByRole("tab", { name: "Page 1" }));
    expect(screen.getByText(/Sophia was supposed to be asleep/i)).toBeInTheDocument();
  });
});
