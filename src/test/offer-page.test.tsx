import fs from "node:fs";
import path from "node:path";
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CustomerFeedbackSection } from "@/components/offer/CustomerFeedbackSection";
import { OfferHeader } from "@/components/offer/OfferHeader";
import { OfferTestimonialsFaqReviews } from "@/components/offer/OfferTestimonialsFaqReviews";
import { ProductBuyBox } from "@/components/offer/ProductBuyBox";
import { ProductGallery } from "@/components/offer/ProductGallery";
import { StoryVideoCarousel } from "@/components/offer/StoryVideoCarousel";
import {
  CHARACTERS,
  CUSTOMER_FEEDBACK_CARDS,
  GABI_INDIVIDUAL_PORTRAITS,
  GALLERY_SLIDES,
  INCLUDED_CARDS,
  INITIAL_FORM_STATE,
  LONG_STORY_VIDEOS,
  WHOP_CHECKOUT_URL,
  cleanChildName,
  loadBookState,
  sanitizeChildName,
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
  const [name, setName] = React.useState(INITIAL_FORM_STATE.name);
  const [char, setChar] = React.useState(INITIAL_FORM_STATE.char);
  const [from, setFrom] = React.useState(INITIAL_FORM_STATE.from);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const hasCustomName = sanitizeChildName(name).length > 0;
  const displayName = cleanChildName(name);

  return (
    <>
      <OfferHeader />
      <ProductGallery activeIndex={activeIndex} onSelectIndex={setActiveIndex} />
      <CustomerFeedbackSection />
      <StoryVideoCarousel />
      <ProductBuyBox
        nameValue={name}
        displayName={displayName}
        hasCustomName={hasCustomName}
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

const noop = () => {};
const playNoop = () => Promise.resolve();
const matchMediaMock = () => ({
  matches: true,
  media: "",
  onchange: null,
  addListener: noop,
  removeListener: noop,
  addEventListener: noop,
  removeEventListener: noop,
  dispatchEvent: () => false,
});

function installDomPolyfills() {
  if (typeof window.matchMedia !== "function") {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: matchMediaMock,
    });
  }
  if (typeof HTMLMediaElement !== "undefined") {
    HTMLMediaElement.prototype.load = noop;
    HTMLMediaElement.prototype.pause = noop;
    HTMLMediaElement.prototype.play = playNoop;
  }
}

describe("Cloned offer 8-slide hero gallery and bonus framing", () => {
  beforeEach(() => {
    installMemoryStorage();
    installDomPolyfills();
  });

  it("preserves the tracking-enriched checkout link when saving personalization", () => {
    render(<ClonedOfferHarness />);
    const link = screen.getByRole("link", {
      name: "Get Your Personalized Christmas Book — $17",
    });
    const trackedUrl = `${WHOP_CHECKOUT_URL}?utm_source=facebook&utm_campaign=christmas`;
    link.setAttribute("href", trackedUrl);
    // Cancel at the document, after React handles the click, to avoid jsdom navigation.
    let preventedByCheckout = true;
    const stopNavigation = (event: Event) => {
      preventedByCheckout = event.defaultPrevented;
      event.preventDefault();
    };
    document.addEventListener("click", stopNavigation, { once: true });
    fireEvent.click(link);
    expect(preventedByCheckout).toBe(false);
    expect(link).toHaveAttribute("href", trackedUrl);
    expect(loadBookState()).toEqual(INITIAL_FORM_STATE);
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

    expect(CHARACTERS.filter((c) => c.gender === "boy").map((c) => c.thumb)).toEqual([
      "/img/menino-opcao-01.png",
      "/img/menino-opcao-02.png",
      "/img/menino-opcao-03.png",
      "/img/menino-opcao-04.png",
      "/img/menino-opcao-05.png",
      "/img/menino-opcao-06.png",
    ]);
    expect(CHARACTERS.filter((c) => c.gender === "girl").map((c) => c.thumb)).toEqual([
      "/img/menina-opcao-01.png",
      "/img/menina-opcao-02.png",
      "/img/menina-opcao-03.png",
      "/img/menina-opcao-04.png",
      "/img/menina-opcao-05.png",
      "/img/menina-opcao-06.png",
    ]);
    expect(GABI_INDIVIDUAL_PORTRAITS.map((p) => p.src)).toEqual([
      "/img/menina-individual-01.png",
      "/img/menina-individual-02.png",
      "/img/menina-individual-03.png",
    ]);
    for (const char of CHARACTERS) {
      expect(char.cover).toBe(`/img/cover-${char.key}.jpg`);
      expect(char.scene1).toBe(`/img/scene1-${char.key}.jpg`);
      expect(fs.existsSync(path.join(publicDir, char.thumb))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, char.cover))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, char.scene1))).toBe(true);
      for (let page = 1; page <= 6; page += 1) {
        expect(fs.existsSync(path.join(publicDir, `img/scene${page}-${char.key}.jpg`))).toBe(true);
        expect(fs.existsSync(path.join(publicDir, `img/color${page}-${char.key}.jpg`))).toBe(true);
      }
    }
    for (const portrait of GABI_INDIVIDUAL_PORTRAITS) {
      expect(fs.existsSync(path.join(publicDir, portrait.src))).toBe(true);
    }

    expect(LONG_STORY_VIDEOS.map((v) => v.src)).toEqual([
      "/videos/video-long-1-grandma-full-story.mp4",
      "/videos/video-long-2-mom-coloring-bundle.mp4",
      "/videos/video-long-3-dad-cover-bedtime.mp4",
    ]);
    for (const video of LONG_STORY_VIDEOS) {
      expect(fs.existsSync(path.join(publicDir, video.src))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, video.poster))).toBe(true);
    }

    expect(INCLUDED_CARDS.map((c) => c.badge)).toEqual([
      "MAIN PRODUCT",
      "FREE BONUS #1",
      "FREE BONUS #2",
    ]);
    expect(INCLUDED_CARDS[2]?.image).toBe("/img/slide-5-certificate-ready.jpg");
  });

  it("starts inputs empty with placeholders, shows live preview + short labels, and updates CTA + localStorage", () => {
    render(<ClonedOfferHarness />);

    expect(screen.getByText("1 / 8")).toBeInTheDocument();
    expect(screen.getByText("$47")).toBeInTheDocument();
    expect(screen.getByText("$17")).toBeInTheDocument();
    expect(screen.getByText(/Includes 2 Free Bonuses/i)).toBeInTheDocument();

    // Step 1 and Step 3 start empty with clear example hints and placeholders
    const nameInput = screen.getByLabelText(/Child's name/i);
    const fromInput = screen.getByLabelText(/Who is it from\?/i);
    expect(nameInput).toHaveValue("");
    expect(nameInput).toHaveAttribute("placeholder", "e.g., Noah");
    expect(fromInput).toHaveValue("");
    expect(fromInput).toHaveAttribute("placeholder", "e.g., Love, Grandma & Grandpa");

    // Step 2 heading + Boy/Girl toggle + 6 Boy options visible initially
    expect(
      screen.getByText("Choose who looks most like your child or grandchild"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Boy" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Girl" })).toHaveAttribute("aria-pressed", "false");
    const charsEl = document.getElementById("chars");
    expect(charsEl).not.toBeNull();
    if (charsEl) {
      expect(within(charsEl).getAllByRole("button")).toHaveLength(6);
    }
    expect(screen.getByRole("button", { name: "Boy · Light · Blonde Hair" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Boy · Deep Brown · Afro" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Girl · Fair · Blonde Bob" }),
    ).not.toBeInTheDocument();

    // 3 individual Gabi portraits + Live Preview cover
    for (const portrait of GABI_INDIVIDUAL_PORTRAITS) {
      expect(screen.getByAltText(portrait.alt)).toBeInTheDocument();
    }
    expect(screen.getByText(/Live Preview — updates as you type/i)).toBeInTheDocument();
    expect(
      screen.getByAltText("Live cover preview: The Night Noah Saved Christmas"),
    ).toBeInTheDocument();
    expect(screen.getByText("e.g., Love, Grandma & Grandpa")).toBeInTheDocument();
    const ctaLink = screen.getByRole("link", {
      name: /Get Your Personalized Christmas Book — \$17/i,
    });
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveAttribute("href", "https://whop.com/checkout/ch_nDcMjiIo1I7ObeT/");
    expect(WHOP_CHECKOUT_URL).toBe("https://whop.com/checkout/ch_nDcMjiIo1I7ObeT/");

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

    // Switching Girl toggle reveals 6 Girl options & updates live cover + pages immediately
    fireEvent.change(nameInput, { target: { value: "Sophia" } });
    fireEvent.click(screen.getByRole("button", { name: "Girl" }));
    if (charsEl) {
      expect(within(charsEl).getAllByRole("button")).toHaveLength(6);
    }
    expect(screen.getByRole("button", { name: "Girl · Fair · Blonde Bob" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Girl · Deep Brown · Puffs" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Girl · Deep Brown · Braids" }));
    fireEvent.change(fromInput, { target: { value: "Love, Nana" } });

    expect(
      screen.getByAltText("Live cover preview: The Night Sophia Saved Christmas"),
    ).toHaveAttribute("src", "/img/cover-girl-4.jpg");
    expect(screen.getByText("Love, Nana")).toBeInTheDocument();
    const sopCtaLink = screen.getByRole("link", {
      name: /Get Sophia's Christmas Book — \$17/i,
    });
    expect(sopCtaLink).toBeInTheDocument();
    expect(sopCtaLink).toHaveAttribute("href", "https://whop.com/checkout/ch_nDcMjiIo1I7ObeT/");
    window.localStorage.removeItem("xmasBook");
    fireEvent.click(sopCtaLink);
    const savedRaw = window.localStorage.getItem("xmasBook");
    expect(savedRaw).not.toBeNull();
    expect(JSON.parse(savedRaw || "{}")).toMatchObject({
      name: "Sophia",
      char: "girl-dark",
      variant: "girl-4",
      from: "Love, Nana",
    });

    // Live Dedication & Story Page 1 tabs update dynamically with child's name + chosen character
    fireEvent.click(screen.getByRole("tab", { name: "Dedication" }));
    expect(screen.getByText("This book was made especially for")).toBeInTheDocument();
    expect(screen.getAllByText("Love, Nana").length).toBeGreaterThanOrEqual(2);
    const dedicationPortraits = screen.getAllByAltText("Deep Brown · Braids");
    expect(dedicationPortraits.length).toBeGreaterThanOrEqual(2);
    for (const imgEl of dedicationPortraits) {
      expect(imgEl).toHaveAttribute("src", "/img/menina-opcao-04.png");
    }
    fireEvent.click(screen.getByRole("tab", { name: "Story Page 1" }));
    expect(screen.getByText(/Sophia was supposed to be asleep/i)).toBeInTheDocument();
    expect(
      screen.getByAltText("Sophia looking out the snowy Christmas Eve window"),
    ).toHaveAttribute("src", "/img/scene1-girl-4.jpg");

    expect(loadBookState()).toMatchObject({
      name: "Sophia",
      char: "girl-4",
      from: "Love, Nana",
    });

    // Header brand + 4 beige Customer Feedback cards + 5 vertical 9:16 video cards
    expect(screen.getByLabelText("Storybook Christmas home")).toBeInTheDocument();
    expect(screen.getAllByLabelText("5 out of 5 stars")).toHaveLength(4);
    expect(CUSTOMER_FEEDBACK_CARDS).toHaveLength(4);
    for (const review of CUSTOMER_FEEDBACK_CARDS) {
      expect(
        screen.getByText((content) => content.includes(review.quote)),
      ).toBeInTheDocument();
      expect(screen.getByText(review.author)).toBeInTheDocument();
      expect(screen.getByText(review.initials)).toBeInTheDocument();
    }
    expect(screen.queryByText(/\[Customer Name/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\[Example Review/i)).not.toBeInTheDocument();

    // Exact top-to-bottom DOM order: gallery -> feedback -> 3 long videos -> personalizer
    const videosSection = document.getElementById("story-videos");
    const feedbackSection = document.getElementById("customer-feedback");
    const personalizerForm = document.getElementById("personalizer");
    expect(videosSection).not.toBeNull();
    expect(feedbackSection).not.toBeNull();
    expect(personalizerForm).not.toBeNull();
    if (videosSection && feedbackSection && personalizerForm) {
      expect(
        Boolean(
          feedbackSection.compareDocumentPosition(videosSection) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      ).toBe(true);
      expect(
        Boolean(
          videosSection.compareDocumentPosition(personalizerForm) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ),
      ).toBe(true);
    }

    // 3 Long Videos: muted autoplay + exclusive Tap for Sound toggle + expanded modal
    expect(screen.getByText(/SEE THE BOOK IN REAL LIFE \(3 FULL VIDEOS\)/i)).toBeInTheDocument();
    expect(screen.getByText("Grandma's Full Tour")).toBeInTheDocument();
    expect(screen.getByText("Coloring & Full Kit")).toBeInTheDocument();
    expect(screen.getByText("Bedtime Magic")).toBeInTheDocument();
    const soundButtons = screen.getAllByRole("button", { name: /^Unmute /i });
    expect(soundButtons).toHaveLength(3);
    if (soundButtons[0]) {
      fireEvent.click(soundButtons[0]);
      expect(screen.getByRole("button", { name: "Mute Grandma's Full Tour" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      expect(screen.getByText("Sound On")).toBeInTheDocument();
      // Clicking sound toggle must NOT open the expanded modal
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    }
    const secondSoundBtn = screen.getByRole("button", { name: "Unmute Coloring & Full Kit" });
    fireEvent.click(secondSoundBtn);
    expect(screen.getByRole("button", { name: "Mute Coloring & Full Kit" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Unmute Grandma's Full Tour" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );

    // Clicking video card expands it in fullscreen modal with loop nav (1 / 3 <-> 3 / 3) and close
    fireEvent.click(screen.getByRole("button", { name: "Expand Grandma's Full Tour" }));
    const modal = screen.getByRole("dialog", { name: /Expanded video: Grandma's Full Tour/i });
    expect(within(modal).getByText("1 / 3")).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    // Loop backward: 1 / 3 -> 3 / 3
    fireEvent.click(within(modal).getByRole("button", { name: "Previous video" }));
    expect(screen.getByText("3 / 3")).toBeInTheDocument();

    // Loop forward: 3 / 3 -> 1 / 3
    fireEvent.click(screen.getByRole("button", { name: "Next video" }));
    expect(screen.getByText("1 / 3")).toBeInTheDocument();

    // Keyboard ArrowRight / Escape
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");

    // Reopen and test touch swipe inside modal + backdrop close
    fireEvent.click(screen.getByRole("button", { name: "Expand Bedtime Magic" }));
    const backdrop = screen.getByRole("dialog", { name: /Expanded video: Bedtime Magic/i });
    expect(within(backdrop).getByText("3 / 3")).toBeInTheDocument();
    const modalVideo = within(backdrop).getByLabelText(
      /Dad reading the personalized Christmas story at bedtime/i,
    );
    fireEvent.touchStart(modalVideo, { touches: [{ clientX: 240, clientY: 160 }] });
    fireEvent.touchEnd(modalVideo, { changedTouches: [{ clientX: 120, clientY: 162 }] });
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
    const firstModalVideo = within(screen.getByRole("dialog")).getByLabelText(
      /Grandma showing the full personalized Christmas storybook tour/i,
    );
    fireEvent.touchStart(firstModalVideo, { touches: [{ clientX: 120, clientY: 160 }] });
    fireEvent.touchEnd(firstModalVideo, { changedTouches: [{ clientX: 240, clientY: 162 }] });
    expect(screen.getByText("3 / 3")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("ensures fail-safe download page & Whop checkout links without silent Noah fallback", () => {
    const downloadHtml = fs.readFileSync(path.resolve(process.cwd(), "public/download.html"), "utf8");
    const previewHtml = fs.readFileSync(
      path.resolve(process.cwd(), "public/personalizer-preview.html"),
      "utf8",
    );
    const bookJs = fs.readFileSync(path.resolve(process.cwd(), "public/book.js"), "utf8");

    expect(previewHtml).toContain("https://whop.com/checkout/ch_nDcMjiIo1I7ObeT/");
    expect(previewHtml).not.toContain("#whop-checkout");
    expect(downloadHtml).toContain('id="readyView" hidden');
    expect(downloadHtml).toContain('id="fallbackView" hidden');
    expect(downloadHtml).toContain("Unlock My Downloads");
    expect(downloadHtml).toContain("url(img/cover-\" + variant.key + \".jpg)");
    expect(downloadHtml).not.toContain("url(img/cover-\" + st.char");
    expect(downloadHtml).toContain("charsBoy");
    expect(downloadHtml).toContain("charsGirl");
    expect(bookJs).toContain('name: ""');
    expect(bookJs).toContain("BOOK.variants");
    expect(bookJs).toContain("resolveVariantKey");
    expect(bookJs).toContain('"cover-" + variantKey + ".jpg"');
    expect(bookJs).toContain('"scene" + (i + 1) + "-" + variantKey + ".jpg"');
    expect(bookJs).toContain('"color3-" + variantKey + ".jpg"');
    expect(bookJs).toContain('"color" + (i + 1) + "-" + variantKey + ".jpg"');
    expect(bookJs).not.toContain('"-" + ch + ".jpg"');
    expect(bookJs).toContain("slide-5-certificate-ready.jpg");
  });
});
