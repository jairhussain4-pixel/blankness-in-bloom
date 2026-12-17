/* ==== CONFIG: live Whop checkout link ($17 USD) ==== */
export const WHOP_CHECKOUT_URL = "https://whop.com/checkout/ch_nDcMjiIo1I7ObeT/";

export type PdfCharacterKey = "boy-light" | "boy-dark" | "girl-light" | "girl-dark";

export type CharacterKey =
  | "boy-1"
  | "boy-2"
  | "boy-3"
  | "boy-4"
  | "boy-5"
  | "boy-6"
  | "girl-1"
  | "girl-2"
  | "girl-3"
  | "girl-4"
  | "girl-5"
  | "girl-6";

export interface BookState {
  name: string;
  char: CharacterKey;
  from: string;
}

export interface ProductFeature {
  id: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BOOK_DEFAULTS: BookState = {
  name: "Noah",
  char: "boy-1",
  from: "Love, Grandma & Grandpa",
};

export const INITIAL_FORM_STATE: BookState = {
  name: "",
  char: "boy-1",
  from: "",
};

export const CHARACTERS: ReadonlyArray<{
  key: CharacterKey;
  pdfChar: PdfCharacterKey;
  gender: "boy" | "girl";
  tone: "light" | "dark";
  toneLabel: string;
  label: string;
  thumb: string;
  cover: string;
  scene1: string;
}> = [
  {
    key: "boy-1",
    pdfChar: "boy-light",
    gender: "boy",
    tone: "light",
    toneLabel: "Light · Blonde Hair",
    label: "Boy 1 · light skin, sandy blonde tousled hair, light eyes",
    thumb: "/img/menino-opcao-01.png",
    cover: "/img/cover-boy-light.jpg",
    scene1: "/img/scene1-boy-light.jpg",
  },
  {
    key: "boy-2",
    pdfChar: "boy-dark",
    gender: "boy",
    tone: "dark",
    toneLabel: "Brown Skin · Curly",
    label: "Boy 2 · warm brown skin, curly black hair, dark eyes",
    thumb: "/img/menino-opcao-02.png",
    cover: "/img/cover-boy-dark.jpg",
    scene1: "/img/scene1-boy-dark.jpg",
  },
  {
    key: "boy-3",
    pdfChar: "boy-light",
    gender: "boy",
    tone: "light",
    toneLabel: "Fair · Ginger Hair",
    label: "Boy 3 · fair skin, ginger copper hair, freckles",
    thumb: "/img/menino-opcao-03.png",
    cover: "/img/cover-boy-light.jpg",
    scene1: "/img/scene1-boy-light.jpg",
  },
  {
    key: "boy-4",
    pdfChar: "boy-light",
    gender: "boy",
    tone: "light",
    toneLabel: "Light Tan · Straight",
    label: "Boy 4 · light olive-tan skin, straight dark hair",
    thumb: "/img/menino-opcao-04.png",
    cover: "/img/cover-boy-light.jpg",
    scene1: "/img/scene1-boy-light.jpg",
  },
  {
    key: "boy-5",
    pdfChar: "boy-dark",
    gender: "boy",
    tone: "dark",
    toneLabel: "Deep Brown · Afro",
    label: "Boy 5 · deep brown skin, short afro-textured hair",
    thumb: "/img/menino-opcao-05.png",
    cover: "/img/cover-boy-dark.jpg",
    scene1: "/img/scene1-boy-dark.jpg",
  },
  {
    key: "boy-6",
    pdfChar: "boy-light",
    gender: "boy",
    tone: "dark",
    toneLabel: "Olive Tan · Wavy",
    label: "Boy 6 · olive-tan skin, wavy brown hair, brown eyes",
    thumb: "/img/menino-opcao-06.png",
    cover: "/img/cover-boy-light.jpg",
    scene1: "/img/scene1-boy-light.jpg",
  },
  {
    key: "girl-1",
    pdfChar: "girl-dark",
    gender: "girl",
    tone: "dark",
    toneLabel: "Deep Brown · Puffs",
    label: "Girl 1 · deep brown skin, curly afro puffs and red bows",
    thumb: "/img/menina-opcao-01.png",
    cover: "/img/cover-girl-dark.jpg",
    scene1: "/img/scene1-girl-dark.jpg",
  },
  {
    key: "girl-2",
    pdfChar: "girl-light",
    gender: "girl",
    tone: "light",
    toneLabel: "Fair · Ginger Braid",
    label: "Girl 2 · fair skin, ginger braid, green eyes, freckles",
    thumb: "/img/menina-opcao-02.png",
    cover: "/img/cover-girl-light.jpg",
    scene1: "/img/scene1-girl-light.jpg",
  },
  {
    key: "girl-3",
    pdfChar: "girl-light",
    gender: "girl",
    tone: "light",
    toneLabel: "Light · Dark Bangs",
    label: "Girl 3 · light tan skin, sleek dark hair with bangs and red bow",
    thumb: "/img/menina-opcao-03.png",
    cover: "/img/cover-girl-light.jpg",
    scene1: "/img/scene1-girl-light.jpg",
  },
  {
    key: "girl-4",
    pdfChar: "girl-dark",
    gender: "girl",
    tone: "dark",
    toneLabel: "Deep Brown · Braids",
    label: "Girl 4 · deep brown skin, beaded braids, dark eyes",
    thumb: "/img/menina-opcao-04.png",
    cover: "/img/cover-girl-dark.jpg",
    scene1: "/img/scene1-girl-dark.jpg",
  },
  {
    key: "girl-5",
    pdfChar: "girl-light",
    gender: "girl",
    tone: "dark",
    toneLabel: "Medium Tan · Wavy",
    label: "Girl 5 · medium tan skin, long wavy brown hair, brown eyes",
    thumb: "/img/menina-opcao-05.png",
    cover: "/img/cover-girl-light.jpg",
    scene1: "/img/scene1-girl-light.jpg",
  },
  {
    key: "girl-6",
    pdfChar: "girl-light",
    gender: "girl",
    tone: "light",
    toneLabel: "Fair · Blonde Bob",
    label: "Girl 6 · fair skin, blonde bob with red headband, blue eyes",
    thumb: "/img/menina-opcao-06.png",
    cover: "/img/cover-girl-light.jpg",
    scene1: "/img/scene1-girl-light.jpg",
  },
];

export const GABI_INDIVIDUAL_PORTRAITS: ReadonlyArray<{
  id: string;
  src: string;
  alt: string;
}> = [
  {
    id: "gabi-1",
    src: "/img/menina-individual-01.png",
    alt: "Gabi smiling in cozy Christmas living room portrait",
  },
  {
    id: "gabi-2",
    src: "/img/menina-individual-02.png",
    alt: "Gabi holding a glowing golden Christmas star",
  },
  {
    id: "gabi-3",
    src: "/img/menina-individual-03.png",
    alt: "Gabi hugging a plush Christmas teddy bear",
  },
];

export const STORY_PAGE_ONE = {
  title: "A Light in the Sky",
  text: "It was Christmas Eve, and the snow was falling softly. {name} was supposed to be asleep, but something sparkled outside the window. High in the starry sky, a tiny golden light flickered... and fell from Santa's sleigh!",
};

export const GALLERY_SLIDES: ReadonlyArray<{
  id: string;
  src: string;
  alt: string;
  label: string;
}> = [
  {
    id: "hero-slide-1",
    src: "/img/hero-slide-1-bundle-main.jpg",
    alt: "The Night Noah Saved Christmas Full-Color Storybook plus 2 Free Bonuses",
    label: "Full Bundle",
  },
  {
    id: "hero-slide-2",
    src: "/img/hero-slide-2-whats-inside.jpg",
    alt: "Full-Color Storybook plus 2 Free Bonuses: Coloring Book and Santa's Certificate",
    label: "What's Inside",
  },
  {
    id: "hero-slide-3",
    src: "/img/hero-slide-3-4-characters.jpg",
    alt: "Choose from 4 illustrated Christmas characters for boys and girls",
    label: "4 Characters",
  },
  {
    id: "hero-slide-4",
    src: "/img/hero-slide-4-book-in-hands.jpg",
    alt: "Printed copy of The Night Noah Saved Christmas held in hands",
    label: "Book in Hands",
  },
  {
    id: "hero-slide-5",
    src: "/img/hero-slide-5-open-story-spread.jpg",
    alt: "Open full-color illustrated story spread on cozy Christmas table",
    label: "Story Spread",
  },
  {
    id: "hero-slide-6",
    src: "/img/hero-slide-6-coloring-in-progress.jpg",
    alt: "Child coloring a black-and-white page from Noah's Christmas Coloring Book",
    label: "Coloring Page",
  },
  {
    id: "hero-slide-7",
    src: "/img/hero-slide-7-coloring-completed.jpg",
    alt: "Completed personalized coloring book pages alongside crayons",
    label: "Colored Pages",
  },
  {
    id: "hero-slide-8",
    src: "/img/hero-slide-8-certificate-and-tablet.jpg",
    alt: "Framed Official Santa's Helper Certificate next to storybook on tablet",
    label: "Certificate",
  },
];

export interface LongVideoItem {
  id: string;
  label: string;
  title: string;
  src: string;
  poster: string;
}

export const LONG_STORY_VIDEOS: ReadonlyArray<LongVideoItem> = [
  {
    id: "video-long-1",
    label: "Grandma's Full Tour",
    title: "Grandma showing the full personalized Christmas storybook tour",
    src: "/videos/video-long-1-grandma-full-story.mp4",
    poster: "/videos/video-long-1-poster.jpg",
  },
  {
    id: "video-long-2",
    label: "Coloring & Full Kit",
    title: "Mom showing the coloring book and full printable kit",
    src: "/videos/video-long-2-mom-coloring-bundle.mp4",
    poster: "/videos/video-long-2-poster.jpg",
  },
  {
    id: "video-long-3",
    label: "Bedtime Magic",
    title: "Dad reading the personalized Christmas story at bedtime",
    src: "/videos/video-long-3-dad-cover-bedtime.mp4",
    poster: "/videos/video-long-3-poster.jpg",
  },
];

export interface CustomerFeedbackItem {
  id: string;
  quote: string;
  author: string;
  initials: string;
}

export const CUSTOMER_FEEDBACK_CARDS: ReadonlyArray<CustomerFeedbackItem> = [
  {
    id: "review-1",
    quote:
      "My daughter was absolutely thrilled when she saw her own name in the story! She wanted me to read it to her every night. It made Christmas feel even more magical and special. Such a beautiful keepsake!",
    author: "Emily R.",
    initials: "ER",
  },
  {
    id: "review-2",
    quote:
      "I bought this for my grandson, and it was the sweetest Christmas surprise! He loved seeing himself as the hero of the story. The illustrations are adorable, and being able to print everything at home was so convenient.",
    author: "Sarah M.",
    initials: "SM",
  },
  {
    id: "review-3",
    quote:
      "We loved the entire bundle! The personalized storybook was wonderful, but the coloring book was an extra hit with the kids. They had so much fun coloring their favorite scenes together. Definitely a special Christmas memory!",
    author: "Jessica T.",
    initials: "JT",
  },
  {
    id: "review-4",
    quote:
      "Such a thoughtful and unique gift! My little boy couldn't believe he was actually the hero saving Christmas. The Santa's Helper certificate was the perfect finishing touch. I would absolutely recommend this to other parents and grandparents!",
    author: "Amanda L.",
    initials: "AL",
  },
];

export const PRODUCT_FEATURES: ReadonlyArray<ProductFeature> = [
  { id: "download", label: "Instant Download" },
  { id: "print", label: "Print at Home or Read on Tablet" },
  { id: "name", label: "Their Name on Every Page" },
  { id: "chars", label: "4 Characters to Choose From" },
  { id: "shipping", label: "No Shipping Wait" },
  { id: "guarantee", label: "15-Day Guarantee" },
];

export const BENEFIT_BULLETS: ReadonlyArray<string> = [
  "Your child is the hero of a magical Christmas Eve adventure, with their name on every page.",
  "Includes a matching coloring book of the same story, plus an official Santa's Helper certificate.",
  "Instant PDF download: print at home tonight or read it on a tablet. No shipping, no waiting.",
];

export const INCLUDED_CARDS: ReadonlyArray<{
  badge: string;
  isMain?: boolean;
  title: string;
  description: string;
  image: string;
  alt: string;
}> = [
  {
    badge: "MAIN PRODUCT",
    isMain: true,
    title: "Full-Color Personalized Storybook (9 Pages, PDF)",
    description:
      'Cover + dedication page + 6 full-color illustrated story pages where your child saves Christmas with Twinkle the reindeer + keepsake "The End" page.',
    image: "/img/cover-boy-light.jpg",
    alt: "Illustrated full-color personalized Christmas storybook cover",
  },
  {
    badge: "FREE BONUS #1",
    title: "Matching Black-and-White Coloring Book (8 Pages, PDF)",
    description:
      "The exact same story in crisp black-and-white line art to print and color as many times as they want.",
    image: "/img/color1-boy-light.jpg",
    alt: "Matching black-and-white Christmas coloring book page",
  },
  {
    badge: "FREE BONUS #2",
    title: "Official Santa's Helper Certificate (PDF)",
    description:
      "Ready to print and frame, signed by Santa with a clean line for their name.",
    image: "/img/slide-5-certificate-ready.jpg",
    alt: "Official Santa's Helper certificate ready to print and frame",
  },
];

export const HOW_IT_WORKS_STEPS: ReadonlyArray<{
  step: number;
  title: string;
  description: string;
}> = [
  {
    step: 1,
    title: "Personalize",
    description: "Type their name, pick their character, and add your dedication.",
  },
  {
    step: 2,
    title: "Instant Download",
    description: "Right after checkout, your 3 print-ready PDFs are generated in seconds.",
  },
  {
    step: 3,
    title: "Print at Home or Read Tonight",
    description:
      "Standard US Letter for any home printer, or open right on a tablet. Zero shipping stress.",
  },
];

export const FAMILY_LOVE_POINTS: ReadonlyArray<string> = [
  "It's a gift about them: kids light up when they hear their own name in the story.",
  "Perfect for last-minute gifts: no shipping deadlines, ready in 2 minutes.",
  "One purchase, endless reading: print it again anytime, and reprint coloring pages whenever they want.",
  "Grandparents far away can send it tonight and read it together on a video call.",
];

export const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    question: "How do I get my book after I pay?",
    answer:
      "Right after checkout you're taken straight to your download page, where your storybook, coloring book, and certificate are created in seconds. You'll also receive a receipt by email from Whop.",
  },
  {
    question: "Is this a physical book?",
    answer:
      "No, it's an instant digital PDF — which means no shipping and no waiting. Print it at home on standard US Letter paper, at a local print shop, or read it on a tablet or phone.",
  },
  {
    question: "Can I make one for more than one child?",
    answer:
      "Yes. On your download page you can change the name and character and download another copy for a brother, sister, or cousin.",
  },
  {
    question: "What ages is it for?",
    answer: "It's written for children ages 3 to 8, as a cozy bedtime read-aloud.",
  },
  {
    question: "What if I made a typo in the name?",
    answer:
      "No problem — just fix the name on your download page and download again right away.",
  },
];

declare global {
  interface Window {
    cleanName?: (n: string) => string;
    cleanFrom?: (f: string) => string;
    fillName?: (t: string, name: string) => string;
    loadState?: () => BookState;
    saveState?: (s: BookState) => void;
  }
}

export function sanitizeChildName(raw: string): string {
  return raw
    .replace(/[^\p{L}\p{M}' .-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 18);
}

export function cleanChildName(raw: string): string {
  if (typeof window !== "undefined" && window.cleanName) return window.cleanName(raw);
  return sanitizeChildName(raw) || BOOK_DEFAULTS.name;
}

const CHARACTER_KEY_SET: ReadonlySet<string> = new Set([
  "boy-1",
  "boy-2",
  "boy-3",
  "boy-4",
  "boy-5",
  "boy-6",
  "girl-1",
  "girl-2",
  "girl-3",
  "girl-4",
  "girl-5",
  "girl-6",
]);

const LEGACY_CHAR_MAP: Record<string, CharacterKey> = {
  "boy-light": "boy-1",
  "boy-dark": "boy-2",
  "girl-light": "girl-6",
  "girl-dark": "girl-1",
};

export function isCharacterKey(value: string | null): value is CharacterKey {
  return value !== null && CHARACTER_KEY_SET.has(value);
}

function resolveCharacterKey(value: unknown): CharacterKey | null {
  if (typeof value !== "string") return null;
  if (isCharacterKey(value)) return value;
  return LEGACY_CHAR_MAP[value] ?? null;
}

export function loadBookState(): BookState {
  const state: BookState = { ...INITIAL_FORM_STATE };
  if (typeof window === "undefined") return state;
  try {
    const raw = window.localStorage.getItem("xmasBook");
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed === "object" && parsed !== null) {
        if ("name" in parsed && typeof parsed.name === "string") state.name = parsed.name;
        const fromVariant =
          "variant" in parsed ? resolveCharacterKey(parsed.variant) : null;
        const fromChar = "char" in parsed ? resolveCharacterKey(parsed.char) : null;
        if (fromVariant) {
          state.char = fromVariant;
        } else if (fromChar) {
          state.char = fromChar;
        }
        if ("from" in parsed && typeof parsed.from === "string") state.from = parsed.from;
      }
    }
    const q = new URLSearchParams(window.location.search);
    const qName = q.get("name");
    const qVariant = resolveCharacterKey(q.get("variant")) ?? resolveCharacterKey(q.get("char"));
    const qFrom = q.get("from");
    if (qName !== null) state.name = qName;
    if (qVariant) state.char = qVariant;
    if (qFrom !== null) state.from = qFrom;
  } catch {
    // Ignore storage errors
  }
  return state;
}

export function saveBookState(state: BookState): void {
  if (typeof window === "undefined") return;
  const match = CHARACTERS.find((c) => c.key === state.char) ?? CHARACTERS[0];
  const pdfChar: PdfCharacterKey = match?.pdfChar ?? "boy-light";
  const payload = {
    name: state.name,
    char: pdfChar,
    variant: state.char,
    from: state.from,
  };
  try {
    window.localStorage.setItem("xmasBook", JSON.stringify(payload));
  } catch {
    // Ignore storage errors
  }
}
