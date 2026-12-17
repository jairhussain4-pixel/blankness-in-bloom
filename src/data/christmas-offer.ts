/* ==== CONFIG: paste the Whop checkout link here ==== */
export const WHOP_CHECKOUT_URL = "#whop-checkout";

export type CharacterKey = "boy-light" | "boy-dark" | "girl-light" | "girl-dark";

export interface BookState {
  name: string;
  char: CharacterKey;
  from: string;
}

export interface BookPageData {
  title: string;
  text: string;
}

export interface GalleryShowcaseItem {
  id: string;
  src: string;
  label: string;
  caption: string;
}

export const BOOK_DEFAULTS: BookState = {
  name: "Noah",
  char: "boy-light",
  from: "Love, Grandma & Grandpa",
};

export const CHARACTERS: ReadonlyArray<{
  key: CharacterKey;
  label: string;
  thumb: string;
  cover: string;
  scene1: string;
}> = [
  {
    key: "boy-light",
    label: "Boy · light skin, sandy-brown hair",
    thumb: "/img/thumb-boy-light.jpg",
    cover: "/img/cover-boy-light.jpg",
    scene1: "/img/scene1-boy-light.jpg",
  },
  {
    key: "boy-dark",
    label: "Boy · brown skin, dark curly hair",
    thumb: "/img/thumb-boy-dark.jpg",
    cover: "/img/cover-boy-dark.jpg",
    scene1: "/img/scene1-boy-dark.jpg",
  },
  {
    key: "girl-light",
    label: "Girl · light skin, golden-brown hair",
    thumb: "/img/thumb-girl-light.jpg",
    cover: "/img/cover-girl-light.jpg",
    scene1: "/img/scene1-girl-light.jpg",
  },
  {
    key: "girl-dark",
    label: "Girl · brown skin, dark curly hair",
    thumb: "/img/thumb-girl-dark.jpg",
    cover: "/img/cover-girl-dark.jpg",
    scene1: "/img/scene1-girl-dark.jpg",
  },
];

export const PAGE_1_DATA: BookPageData = {
  title: "A Light in the Sky",
  text: "It was Christmas Eve, and the snow was falling softly. {name} was supposed to be asleep, but something sparkled outside the window. High in the starry sky, a tiny golden light flickered... and fell from Santa's sleigh!",
};

export const GALLERY_SHOWCASE_ITEMS: ReadonlyArray<GalleryShowcaseItem> = [
  {
    id: "characters",
    src: "/img/showcase-4-characters.jpg",
    label: "4 Characters",
    caption: "Choose from 4 illustrated characters to match your child",
  },
  {
    id: "storybook",
    src: "/img/showcase-storybook-pages.jpg",
    label: "Storybook Pages",
    caption: "9 full-color illustrated storybook pages with their name on every page",
  },
  {
    id: "coloring",
    src: "/img/showcase-coloring-pages.jpg",
    label: "Coloring Pages",
    caption: "Matching black-and-white coloring book of the complete story",
  },
  {
    id: "certificate",
    src: "/img/certificate-border.jpg",
    label: "Certificate",
    caption: "Official Santa's Helper certificate ready to print and frame",
  },
];

export const BENEFIT_BULLETS: ReadonlyArray<string> = [
  "Your child is the hero of a magical Christmas Eve adventure, with their name on every page.",
  "Includes a matching coloring book of the same story, plus an official Santa's Helper certificate.",
  "Instant PDF download: print at home tonight or read it on a tablet. No shipping, no waiting.",
];

export const FEATURE_PILLS: ReadonlyArray<{ id: string; label: string }> = [
  { id: "download", label: "Instant Download" },
  { id: "print", label: "Print at Home or Read on Tablet" },
  { id: "name", label: "Their Name on Every Page" },
  { id: "chars", label: "4 Characters to Choose From" },
  { id: "shipping", label: "No Shipping Wait" },
  { id: "guarantee", label: "15-Day Guarantee" },
];

export const INCLUDED_CARDS: ReadonlyArray<{
  title: string;
  description: string;
  image: string;
  alt: string;
}> = [
  {
    title: "Illustrated Full-Color Storybook (PDF)",
    description:
      '9 pages: personalized cover, dedication page, 6 fully illustrated story pages, and a keepsake "The End" page with space for their Christmas wish.',
    image: "/img/cover-boy-light.jpg",
    alt: "Illustrated full-color Christmas storybook cover",
  },
  {
    title: "Matching Coloring Book (PDF)",
    description:
      'The same story in 6 crisp black-and-white coloring pages, plus a personalized cover and a "Draw Yourself with Santa!" page.',
    image: "/img/color1-boy-light.jpg",
    alt: "Black-and-white Christmas coloring book page",
  },
  {
    title: "Official Santa's Helper Certificate (PDF)",
    description:
      "Signed by Santa, personalized with your child's name and your dedication. Ready to print and frame.",
    image: "/img/certificate-border.jpg",
    alt: "Official Santa's Helper certificate with holly and gold wax seal border",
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

export const FAQ_ITEMS: ReadonlyArray<{ question: string; answer: string }> = [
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

export function cleanChildName(raw: string): string {
  if (typeof window !== "undefined" && window.cleanName) return window.cleanName(raw);
  const cleaned = raw
    .replace(/[^\p{L}\p{M}' .-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 18);
  return cleaned || BOOK_DEFAULTS.name;
}

export function cleanDedicationFrom(raw: string): string {
  if (typeof window !== "undefined" && window.cleanFrom) return window.cleanFrom(raw);
  return raw.replace(/\s+/g, " ").trim().slice(0, 60);
}

export function fillChildName(template: string, name: string): string {
  if (typeof window !== "undefined" && window.fillName) return window.fillName(template, name);
  return template.split("{name}").join(name);
}

export function isCharacterKey(value: string | null): value is CharacterKey {
  return (
    value === "boy-light" ||
    value === "boy-dark" ||
    value === "girl-light" ||
    value === "girl-dark"
  );
}

export function loadBookState(): BookState {
  if (typeof window !== "undefined" && window.loadState) {
    const loaded = window.loadState();
    return {
      name: typeof loaded.name === "string" ? loaded.name : BOOK_DEFAULTS.name,
      char: isCharacterKey(loaded.char) ? loaded.char : BOOK_DEFAULTS.char,
      from: typeof loaded.from === "string" ? loaded.from : BOOK_DEFAULTS.from,
    };
  }
  const state: BookState = { ...BOOK_DEFAULTS };
  if (typeof window === "undefined") return state;
  try {
    const raw = window.localStorage.getItem("xmasBook");
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed === "object" && parsed !== null) {
        if ("name" in parsed && typeof parsed.name === "string") state.name = parsed.name;
        if ("char" in parsed && typeof parsed.char === "string" && isCharacterKey(parsed.char)) {
          state.char = parsed.char;
        }
        if ("from" in parsed && typeof parsed.from === "string") state.from = parsed.from;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return state;
}

export function saveBookState(state: BookState): void {
  if (typeof window !== "undefined" && window.saveState) {
    window.saveState(state);
    return;
  }
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem("xmasBook", JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}
