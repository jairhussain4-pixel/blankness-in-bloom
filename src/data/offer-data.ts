export interface ProductFeature {
  icon: string;
  label: string;
}

export interface GiftTier {
  threshold: number;
  heading: string;
  items: {
    title: string;
    image: string;
  }[];
}

export interface FbtBundleItem {
  id: number;
  handle: string;
  title: string;
  priceCents: number;
  compareAtPriceCents: number;
  image: string;
}

export interface UgcVideoItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  thumbnail: string;
  poster: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  strongText?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  initial: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export const PRODUCT_INFO = {
  id: 6657953988698,
  handle: "alphabet-bundle",
  title: "The Ultimate Alphabet Bundle",
  vendor: "My Nerdy Teacher",
  rating: 4.85,
  reviewCount: 1058,
  priceCents: 1900,
  compareAtPriceCents: 15000,
  savingsDollars: 131,
  discountPercent: 87,
  tptUrl:
    "https://www.teacherspayteachers.com/Product/The-Ultimate-Alphabet-Tracing-Worksheet-Letter-of-the-Week-Handwriting-Practice-6586366?utm_source=mynerdyteacher.com&utm_campaign=The%20Ultimate%20Alphabet%20Bundle",
  buy3Get1Url: "https://mynerdyteacher.com/collections/buy-3-get-1-free/products/buy3get1-free-b4",
  youtubeEmbedUrl: "https://www.youtube.com/embed/_JuI-C1XNA8",
  youtubePoster: "/images/description/youtube-poster.jpg",
};

const GALLERY_EXTENSIONS: ReadonlyArray<string> = [
  "png", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg",
  "jpg", "jpg", "jpg", "jpg", "png", "png", "png", "png", "png", "png",
  "png", "png", "png", "png", "png", "png", "jpg", "jpg", "jpg", "jpg",
  "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg",
  "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg",
  "jpg",
];

export const GALLERY_IMAGES: ReadonlyArray<{ src: string; alt: string }> = GALLERY_EXTENSIONS.map(
  (ext, index) => ({
    src: `/images/gallery/slide-${String(index + 1).padStart(2, "0")}.${ext}`,
    alt: `The Ultimate Alphabet Bundle preview slide ${index + 1}`,
  }),
);

export const PRODUCT_FEATURES: ReadonlyArray<ProductFeature> = [
  { icon: "/images/features/zero-prep.png", label: "Zero Prep Needed" },
  { icon: "/images/features/designed-by-teachers.png", label: "Designed by Teachers" },
  { icon: "/images/features/instant-download.png", label: "Instant Download" },
  { icon: "/images/features/instant-print.png", label: "Instant Print and Go" },
  { icon: "/images/features/lifetime-access.png", label: "Lifetime Access" },
  { icon: "/images/features/satisfaction-guarantee.png", label: "Satisfaction Guarantee" },
];

export const GIFT_TIERS: ReadonlyArray<GiftTier> = [
  {
    threshold: 3000,
    heading: "Get FREE Gifts on purchases above $30",
    items: [
      {
        title: "Rhyming CVC Words Pocket Chart Bundle",
        image: "/images/gifts/rhyming-cvc-words.jpg",
      },
      {
        title: "Decodable Sentences Pocket Chart Bundle",
        image: "/images/gifts/decodable-sentences.jpg",
      },
    ],
  },
  {
    threshold: 4500,
    heading: "Get FREE Gifts on purchases above $45",
    items: [
      {
        title: "The Ultimate Teacher Planner Bundle",
        image: "/images/gifts/teacher-planner.jpg",
      },
      {
        title: "FREE Monthly Draw & Write Directed Drawing MEGA BUNDLE",
        image: "/images/gifts/directed-drawing.jpg",
      },
    ],
  },
];

export const FBT_ITEMS: ReadonlyArray<FbtBundleItem> = [
  {
    id: 6657953988698,
    handle: "alphabet-bundle",
    title: "The Ultimate Alphabet Bundle",
    priceCents: 1900,
    compareAtPriceCents: 15000,
    image: "/images/gallery/slide-01.png",
  },
  {
    id: 6663467597914,
    handle: "math-and-literacy-bundle",
    title: "The Ultimate Math and Literacy Bundle",
    priceCents: 1900,
    compareAtPriceCents: 20000,
    image: "/images/fbt/fbt-1.jpg",
  },
  {
    id: 6661828608090,
    handle: "the-ultimate-sight-word-bundle-just-19-190-value",
    title: "The Ultimate Sight Word Bundle",
    priceCents: 1995,
    compareAtPriceCents: 19000,
    image: "/images/fbt/fbt-2.jpg",
  },
];

export const UGC_VIDEOS: ReadonlyArray<UgcVideoItem> = [
  {
    id: "ugc-01",
    title: "Classroom Flip-Through #1",
    caption: "Letter of the Week in action",
    src: "/videos/ugc-01.mp4",
    thumbnail: "/images/ugc/ugc-01.jpg",
    poster: "/images/ugc/ugc-01.jpg",
  },
  {
    id: "ugc-02",
    title: "Alphabet Centers Setup #2",
    caption: "Hands-on literacy centers",
    src: "/videos/ugc-02.mp4",
    thumbnail: "/images/ugc/ugc-02.jpg",
    poster: "/images/ugc/ugc-02.jpg",
  },
  {
    id: "ugc-03",
    title: "Teacher Print & Go Prep #3",
    caption: "Zero-prep morning work",
    src: "/videos/ugc-03.mp4",
    thumbnail: "/images/ugc/ugc-03.jpg",
    poster: "/images/ugc/ugc-03.jpg",
  },
  {
    id: "ugc-04",
    title: "Student Engagement #4",
    caption: "Differentiated tracing pages",
    src: "/videos/ugc-04.mp4",
    thumbnail: "/images/ugc/ugc-04.jpg",
    poster: "/images/ugc/ugc-04.jpg",
  },
];

export const HERO_TESTIMONIAL: TestimonialItem = {
  quote:
    '"This bundle is absolutely amazing. Everything you could possibly need to teach letters/sounds with options for differentiating."',
  author: "Verified Teacher",
  avatar: "/images/testimonials/hero-teacher.jpg",
};

export const CLASSROOM_TESTIMONIALS: ReadonlyArray<TestimonialItem> = [
  {
    quote:
      '"We teach one letter each week and this packet is used to support that. I like that each packet has the same activities for each letter so my students know what to expect each week and have become more independent. There are lots of levels of differentiation included as well."',
    author: "Laura H.",
    avatar: "/images/testimonials/laura-h.jpg",
  },
  {
    quote:
      '"This resource is BEYOND AMAZING! There are so many choices for each letter of the alphabet! I can easily differentiate instruction according to my students\' needs. I foresee using this for many years and each year choosing different parts of the packet. HOME RUN!!! Thanks so very much!"',
    author: "Jennifer J.",
    avatar: "/images/testimonials/jennifer-j.jpg",
  },
  {
    quote:
      '"This was my saving grace during ABC boot camp. 97 % of my kinders mastered letter names & sounds by December."',
    author: "Shannon N.",
    avatar: "/images/testimonials/shannon-n.jpg",
  },
];

export const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    question: "How do I access the resources after purchase?",
    answer:
      "Once you complete your purchase, the downloadable file(s) will be sent directly to your email. You can also download them immediately from the order confirmation page.",
  },
  {
    question: "Can I re-download my purchase later?",
    answer:
      "Yes! You can use the original download link sent to your email. If you’ve lost access, just contact us and we’ll help you retrieve your files.",
  },
  {
    question: "Do I need a subscription to buy resources for regular updates?",
    answer:
      "No subscription needed! You can purchase individual resources as you need them — no commitments. The updates are made to the parent file that you'll always have access to.",
  },
  {
    question: "Can I use these resources for commercial purposes or share them with other teachers?",
    strongText: "intended for personal and single-classroom use only",
    answer:
      "The products are intended for personal and single-classroom use only. Sharing, distributing, or using these materials for commercial purposes is strictly prohibited. If colleagues are interested, please direct them to our product page. Thank you for respecting our copyright.",
  },
  {
    question: "What file formats are included in the bundle?",
    answer:
      "The resources in this bundle are provided in PDF format, which is universally compatible with most computers and devices. This ensures easy printing and viewing.",
  },
];

export const REVIEW_HISTOGRAM = [
  { rating: 5, frequency: 914, percentage: 86 },
  { rating: 4, frequency: 134, percentage: 13 },
  { rating: 3, frequency: 8, percentage: 1 },
  { rating: 2, frequency: 1, percentage: 0 },
  { rating: 1, frequency: 1, percentage: 0 },
] as const;

export const CUSTOMER_REVIEWS: ReadonlyArray<CustomerReview> = [
  {
    id: "3c127e47-0bbd-4915-be8e-6034d50a3c35",
    author: "Viviana Gomez",
    initial: "V",
    rating: 5,
    title: "Simply amazing resources!! Thank",
    body: "Simply amazing resources!! Thank you!",
    date: "Dec 13, 2026",
    verified: true,
  },
  {
    id: "5c9642be-ac26-4e91-ad6c-9d9cbf86642f",
    author: "Anonymous",
    initial: "A",
    rating: 5,
    title: "amazing for the",
    body: "amazing for the kids",
    date: "Dec 10, 2026",
    verified: true,
  },
  {
    id: "2a96339a-7d3f-4d61-b001-fde9aeaddbf3",
    author: "Anonymous",
    initial: "A",
    rating: 4,
    title: "Nice",
    body: "Nice package",
    date: "Dec 02, 2026",
    verified: true,
  },
  {
    id: "9635fb19-b080-4474-bc09-0502a667b271",
    author: "Lisa Coppick",
    initial: "L",
    rating: 5,
    title: "Great resource! I am so excited to use it with",
    body: "Great resource! I am so excited to use it with my prek class!!",
    date: "Dec 02, 2026",
    verified: true,
  },
  {
    id: "5cfddde6-49b5-4668-b7e1-40be461f7f6a",
    author: "Anonymous",
    initial: "A",
    rating: 4,
    title: "Great price for the quality and quantity that you receive",
    body: "Great price for the quality and quantity that you receive. The sheets are perfect for working at home with my PK child. Easy simple instructions!",
    date: "Nov 24, 2026",
    verified: true,
  },
];

export const BUNDLE_INCLUDES = [
  {
    title: "Letter of the Week Set",
    detail: "(1,300 pages, 50 pages for each alphabet letter valued at $45)",
  },
  {
    title: "Alphabet Practice Worksheets",
    detail: "for More Advanced Students (26 pages, valued at $5)",
  },
  {
    title: "Low Prep Printable Alphabet Centers",
    detail: "(30 centers, 573 printable pages - valued at $50)",
    previewUrl:
      "https://www.dropbox.com/s/v4vug9x79r1mz2c/3.%20Printable%20Centers%20Preview.pdf?dl=0",
  },
];

export const BUNDLE_BONUSES = [
  {
    title: "Digital Alphabet Centers for Google Slides and SeeSaw",
    detail: "(valued at $50)",
  },
  {
    title: "Number of the Day Worksheets 1-10",
    detail: "(300 pages, valued at $20)",
    previewUrl:
      "https://www.dropbox.com/s/c3adi21m3fa2bif/BONUS%202%20Numbers%201-10%20Preview.pdf?dl=0",
  },
  {
    title: "Number of the Day Worksheets 11-20",
    detail: "(300 pages, valued at $20)",
    previewUrl:
      "https://www.dropbox.com/s/p3f9v7zox99f5nl/BONUS%203%20Numbers%2011-20%20Preview.pdf?dl=0",
  },
];

export function formatMoney(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function formatMoneyCompact(cents: number): string {
  return `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
}
