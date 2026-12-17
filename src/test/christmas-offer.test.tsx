import fs from "node:fs";
import path from "node:path";
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { HeroLivePreview } from "@/components/christmas/HeroLivePreview";
import { HeroPersonalizer } from "@/components/christmas/HeroPersonalizer";
import { OfferSections } from "@/components/christmas/OfferSections";
import {
  BOOK_DEFAULTS,
  CHARACTERS,
  GALLERY_SHOWCASE_ITEMS,
  cleanChildName,
  loadBookState,
  saveBookState,
} from "@/data/christmas-offer";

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

function OfferHarness() {
  const [name, setName] = React.useState(BOOK_DEFAULTS.name);
  const [char, setChar] = React.useState(BOOK_DEFAULTS.char);
  const [from, setFrom] = React.useState(BOOK_DEFAULTS.from);
  const displayName = cleanChildName(name);
  return (
    <>
      <HeroLivePreview displayName={displayName} charKey={char} />
      <HeroPersonalizer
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
    </>
  );
}

describe("Christmas Storybook Offer", () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it("keeps all required img, fonts, vendor, book.js, and download.html assets at public root", () => {
    const publicDir = path.resolve(process.cwd(), "public");
    expect(fs.existsSync(path.join(publicDir, "book.js"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "download.html"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "style.css"))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, "vendor", "jspdf.umd.min.js"))).toBe(true);

    for (const fontFile of [
      "BerkshireSwash-Regular.ttf",
      "Andika-Regular.ttf",
      "Andika-Bold.ttf",
      "GreatVibes-Regular.ttf",
    ]) {
      expect(fs.existsSync(path.join(publicDir, "fonts", fontFile))).toBe(true);
    }

    for (const char of CHARACTERS) {
      expect(fs.existsSync(path.join(publicDir, char.cover))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, char.thumb))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, char.scene1))).toBe(true);
    }

    for (const item of GALLERY_SHOWCASE_ITEMS) {
      expect(fs.existsSync(path.join(publicDir, item.src))).toBe(true);
    }
  });

  it("updates cover, Page 1 preview, CTA text, and localStorage state cleanly", () => {
    const state = { ...BOOK_DEFAULTS, name: "Sophia" };
    saveBookState(state);
    expect(loadBookState().name).toBe("Sophia");

    const displayName = cleanChildName(state.name);
    const { rerender } = render(
      <>
        <HeroLivePreview displayName={displayName} charKey={state.char} />
        <HeroPersonalizer
          nameValue={state.name}
          displayName={displayName}
          charKey={state.char}
          fromValue={state.from}
          onNameChange={() => {}}
          onCharChange={() => {}}
          onFromChange={() => {}}
          onCheckoutClick={() => saveBookState(state)}
        />
        <OfferSections />
      </>,
    );

    expect(screen.getByText("Sophia")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Get Sophia's Christmas Book — \$17/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Page 1" }));
    expect(screen.getByText(/Sophia was supposed to be asleep/i)).toBeInTheDocument();

    rerender(<OfferSections />);
    expect(
      screen.getByRole("heading", { name: /15-Day Money-Back Guarantee/i }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/Alphabet Bundle/i)).not.toBeInTheDocument();
  });

  it("updates Cover, Page 1, CTA, and localStorage live on keystroke and character pick", () => {
    render(<OfferHarness />);
    const nameInput = screen.getByLabelText(/Child's name/i);
    fireEvent.change(nameInput, { target: { value: "Emma" } });
    fireEvent.click(screen.getByRole("button", { name: /Girl · brown skin, dark curly hair/i }));

    expect(screen.getByText("Emma")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Get Emma's Christmas Book — \$17/i }),
    ).toBeInTheDocument();
    expect(loadBookState()).toMatchObject({ name: "Emma", char: "girl-dark" });

    fireEvent.click(screen.getByRole("tab", { name: "Page 1" }));
    expect(screen.getByText(/Emma was supposed to be asleep/i)).toBeInTheDocument();
  });
});
