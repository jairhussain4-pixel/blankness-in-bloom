import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { HeroLivePreview } from "@/components/christmas/HeroLivePreview";
import { HeroPersonalizer } from "@/components/christmas/HeroPersonalizer";
import { OfferHeader } from "@/components/christmas/OfferHeader";
import { OfferSections } from "@/components/christmas/OfferSections";
import { StickyMobileCta } from "@/components/christmas/StickyMobileCta";
import {
  BOOK_DEFAULTS,
  cleanChildName,
  loadBookState,
  saveBookState,
  type BookState,
  type CharacterKey,
} from "@/data/christmas-offer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Night Your Child Saved Christmas — Personalized Storybook" },
      {
        name: "description",
        content:
          "Put your child or grandchild inside their own personalized Christmas storybook PDF bundle. Ready to print in 2 minutes for $17.",
      },
      { property: "og:title", content: "The Night Your Child Saved Christmas" },
      {
        property: "og:description",
        content:
          "Personalized Christmas storybook, matching coloring book, and Santa's Helper certificate PDF bundle — ready in 2 minutes.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ChristmasOfferPage,
});

function ChristmasOfferPage() {
  const [bookState, setBookState] = useState<BookState>(BOOK_DEFAULTS);

  useEffect(() => {
    const loaded = loadBookState();
    setBookState(loaded);
  }, []);

  const displayName = cleanChildName(bookState.name);

  const updateState = (patch: Partial<BookState>) => {
    setBookState((prev) => {
      const next = { ...prev, ...patch };
      saveBookState(next);
      return next;
    });
  };

  const handleNameChange = (name: string) => updateState({ name });
  const handleCharChange = (char: CharacterKey) => updateState({ char });
  const handleFromChange = (from: string) => updateState({ from });

  const handlePersist = () => {
    saveBookState(bookState);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FBF5E6] text-[#2D2621]">
      <OfferHeader displayName={displayName} />

      <main className="flex-1">
        {/* 2. Hero: 2-Column Product Layout */}
        <section className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_1fr] gap-7 lg:gap-10 items-start">
            <HeroLivePreview displayName={displayName} charKey={bookState.char} />

            <HeroPersonalizer
              nameValue={bookState.name}
              displayName={displayName}
              charKey={bookState.char}
              fromValue={bookState.from}
              onNameChange={handleNameChange}
              onCharChange={handleCharChange}
              onFromChange={handleFromChange}
              onCheckoutClick={handlePersist}
            />
          </div>
        </section>

        <OfferSections />
      </main>

      <StickyMobileCta
        rawName={bookState.name}
        displayName={displayName}
        onSaveState={handlePersist}
      />
    </div>
  );
}
