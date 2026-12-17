import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  CHARACTERS,
  GALLERY_SHOWCASE_ITEMS,
  PAGE_1_DATA,
  fillChildName,
  type CharacterKey,
} from "@/data/christmas-offer";
import { useModalDialog } from "@/hooks/use-modal-dialog";

interface HeroLivePreviewProps {
  displayName: string;
  charKey: CharacterKey;
}

type PreviewTab = "cover" | "page1";

export function HeroLivePreview({ displayName, charKey }: HeroLivePreviewProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("cover");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const dialogRef = useModalDialog(lightboxIndex !== null, () => setLightboxIndex(null));
  const selectedChar = CHARACTERS.find((c) => c.key === charKey) ?? CHARACTERS[0];
  const coverUrl = selectedChar ? selectedChar.cover : "/img/cover-boy-light.jpg";
  const scene1Url = selectedChar ? selectedChar.scene1 : "/img/scene1-boy-light.jpg";

  const dynamicNameFontSize =
    displayName.length > 9
      ? `clamp(26px, ${Math.max(5, 9 - (displayName.length - 9) * 0.45)}cqw, 84px)`
      : undefined;

  const activeLightboxItem =
    lightboxIndex !== null ? GALLERY_SHOWCASE_ITEMS[lightboxIndex] ?? null : null;

  const stepLightbox = (delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return 0;
      const total = GALLERY_SHOWCASE_ITEMS.length;
      return (prev + delta + total) % total;
    });
  };

  return (
    <div id="preview" className="w-full">
      {/* Live Preview Tabs: Cover | Page 1 */}
      <div className="flex gap-2 mb-3" role="tablist" aria-label="Live book preview tabs">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "cover"}
          onClick={() => setActiveTab("cover")}
          className={`flex-1 py-2.5 px-4 rounded-full border-2 font-bold text-sm sm:text-base transition-colors cursor-pointer ${
            activeTab === "cover"
              ? "bg-[#1C4D34] border-[#1C4D34] text-white"
              : "bg-white border-[#1C4D34] text-[#1C4D34] hover:bg-[#1C4D34]/5"
          }`}
        >
          Cover
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "page1"}
          onClick={() => setActiveTab("page1")}
          className={`flex-1 py-2.5 px-4 rounded-full border-2 font-bold text-sm sm:text-base transition-colors cursor-pointer ${
            activeTab === "page1"
              ? "bg-[#1C4D34] border-[#1C4D34] text-white"
              : "bg-white border-[#1C4D34] text-[#1C4D34] hover:bg-[#1C4D34]/5"
          }`}
        >
          Page 1
        </button>
      </div>

      {/* Live Preview Stage */}
      {activeTab === "cover" ? (
        <div className="xmas-cover-wrap">
          <div
            id="vCover"
            className="xmas-cover"
            role="img"
            aria-label={`Live personalized cover preview: The Night ${displayName} Saved Christmas`}
          >
            <img
              src={coverUrl}
              alt=""
              width={900}
              height={1200}
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover block"
            />
            <div className="xmas-cover-title">
              <div className="xmas-cover-t1">The Night</div>
              <div
                id="cName"
                className="xmas-cover-nm"
                style={dynamicNameFontSize ? { fontSize: dynamicNameFontSize } : undefined}
              >
                {displayName}
              </div>
              <div className="xmas-cover-t2">Saved Christmas</div>
            </div>
          </div>
        </div>
      ) : (
        <div
          id="vPage"
          className="bg-[#FBF5E6] rounded-xl overflow-hidden border border-[#C49634]/40 shadow-[0_14px_30px_rgba(0,0,0,0.16)]"
        >
          <img
            id="pImg"
            src={scene1Url}
            alt={`Page 1 illustration for ${displayName}`}
            width={1024}
            height={768}
            className="w-full aspect-[4/3] object-cover border-b-4 border-[#C49634]"
          />
          <div className="px-5 sm:px-7 py-5 text-center">
            <h3 id="pTitle" className="font-heading text-2xl sm:text-[26px] text-[#AA2022] mb-2">
              {PAGE_1_DATA.title}
            </h3>
            <p id="pText" className="text-[15px] sm:text-[17px] leading-relaxed text-[#2D2621]">
              {fillChildName(PAGE_1_DATA.text, displayName)}
            </p>
          </div>
        </div>
      )}

      {/* Clickable Gallery Thumbnails */}
      <div className="mt-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#5b5045] mb-2">
          Preview Bundle Gallery (Click to Enlarge)
        </p>
        <div className="grid grid-cols-4 gap-2.5">
          {GALLERY_SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-lg overflow-hidden border-2 border-[#ead9b5] hover:border-[#C49634] bg-white text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1C4D34]"
              aria-label={`Open full preview: ${item.label}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f3e9d2]">
                <img
                  src={item.src}
                  alt={item.label}
                  width={320}
                  height={240}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </div>
              <span className="block px-1.5 py-1 text-[11px] sm:text-xs font-bold text-[#2D2621] truncate text-center">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Showcase Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightboxIndex(null)}
        className="m-auto p-0 bg-transparent backdrop:bg-black/80 max-w-4xl w-[95vw] rounded-2xl overflow-hidden"
        aria-label="Gallery image preview"
      >
        {activeLightboxItem && (
          <div className="relative bg-[#FBF5E6] border border-[#C49634] rounded-2xl p-3 sm:p-5">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#1C4D34] text-white flex items-center justify-center hover:bg-[#143926] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.caption}
              width={1200}
              height={900}
              className="w-full max-h-[75vh] object-contain mx-auto rounded-lg bg-white"
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#C49634] bg-white text-sm font-bold text-[#2D2621] hover:bg-[#f3e9d2] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <p className="text-xs sm:text-sm font-bold text-center text-[#1C4D34]">
                {activeLightboxItem.caption}
              </p>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#C49634] bg-white text-sm font-bold text-[#2D2621] hover:bg-[#f3e9d2] cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
