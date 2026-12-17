import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  CHARACTERS,
  GALLERY_SLIDES,
  PAGE_1_DATA,
  fillChildName,
  type CharacterKey,
} from "@/data/offer-data";
import { useModalDialog } from "@/hooks/use-modal-dialog";

interface ProductGalleryProps {
  displayName: string;
  charKey: CharacterKey;
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

type LivePreviewTab = "cover" | "page1";

export function ProductGallery({
  displayName,
  charKey,
  activeIndex,
  onSelectIndex,
}: ProductGalleryProps) {
  const [liveTab, setLiveTab] = useState<LivePreviewTab>("cover");
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useModalDialog(zoomOpen, () => setZoomOpen(false));
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  const selectedChar = CHARACTERS.find((c) => c.key === charKey) ?? CHARACTERS[0];
  const coverUrl = selectedChar ? selectedChar.cover : "/img/cover-boy-light.jpg";
  const scene1Url = selectedChar ? selectedChar.scene1 : "/img/scene1-boy-light.jpg";

  const total = GALLERY_SLIDES.length;
  const activeSlide = GALLERY_SLIDES[activeIndex] ?? GALLERY_SLIDES[0];

  const dynamicNameFontSize =
    displayName.length > 9
      ? `clamp(26px, ${Math.max(5, 9 - (displayName.length - 9) * 0.45)}cqw, 84px)`
      : undefined;

  const goTo = (index: number) => {
    const wrapped = ((index % total) + total) % total;
    onSelectIndex(wrapped);
  };

  useEffect(() => {
    const container = thumbStripRef.current;
    if (!container) return;
    const btn = container.children[activeIndex];
    if (btn instanceof HTMLElement && typeof btn.scrollIntoView === "function") {
      btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeIndex]);

  return (
    <div className="w-full">
      {/* Cover / Page 1 Live Tab Switcher when viewing the Live Cover Slide */}
      {activeIndex === 0 && (
        <div className="flex gap-2 mb-3" role="tablist" aria-label="Live personalized preview tabs">
          <button
            type="button"
            role="tab"
            aria-selected={liveTab === "cover"}
            onClick={() => setLiveTab("cover")}
            className={`flex-1 py-2 px-4 rounded-full border-2 font-bold text-sm transition-colors cursor-pointer ${
              liveTab === "cover"
                ? "bg-[#1C4D34] border-[#1C4D34] text-white"
                : "bg-white border-[#1C4D34] text-[#1C4D34] hover:bg-[#1C4D34]/5"
            }`}
          >
            Cover
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={liveTab === "page1"}
            onClick={() => setLiveTab("page1")}
            className={`flex-1 py-2 px-4 rounded-full border-2 font-bold text-sm transition-colors cursor-pointer ${
              liveTab === "page1"
                ? "bg-[#1C4D34] border-[#1C4D34] text-white"
                : "bg-white border-[#1C4D34] text-[#1C4D34] hover:bg-[#1C4D34]/5"
            }`}
          >
            Page 1
          </button>
        </div>
      )}

      {/* Main Featured Product Frame */}
      <div className="relative w-full rounded-lg overflow-hidden border border-[#C49634]/40 bg-white group">
        {activeIndex === 0 ? (
          liveTab === "cover" ? (
            <div className="xmas-cover-wrap p-3 sm:p-5 bg-[#f3e9d2]/60">
              <div
                id="vCover"
                className="xmas-cover max-w-[440px] mx-auto"
                role="img"
                aria-label={`Live personalized cover preview: The Night ${displayName} Saved Christmas`}
              >
                <img
                  src={coverUrl}
                  alt={`The Night ${displayName} Saved Christmas personalized cover`}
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
            <div id="vPage" className="bg-[#FBF5E6]">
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
          )
        ) : (
          activeSlide && (
            <div className="aspect-square w-full bg-white flex items-center justify-center">
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                width={1024}
                height={1024}
                className="w-full h-full object-contain bg-white"
              />
            </div>
          )
        )}

        {/* Slide counter badge */}
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-[#1C4D34]/85 text-white text-xs font-bold">
          {activeIndex + 1} / {total}
        </div>

        {/* Zoom trigger */}
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Zoom product image"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#C49634]/40 shadow-sm flex items-center justify-center text-[#1C4D34] hover:text-[#AA2022] transition-colors cursor-pointer"
        >
          <Expand className="w-4 h-4" />
        </button>

        {/* Prev / Next arrows */}
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous image"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#C49634]/40 shadow flex items-center justify-center text-[#1C4D34] hover:bg-[#AA2022] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next image"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#C49634]/40 shadow flex items-center justify-center text-[#1C4D34] hover:bg-[#AA2022] hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-1.5 mt-4">
        {GALLERY_SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`View slide ${i + 1}: ${slide.label}`}
            className={`h-2 rounded-[3px] transition-all cursor-pointer ${
              activeIndex === i ? "w-5 bg-[#AA2022]" : "w-2 bg-[#d6c59f] hover:bg-[#C49634]"
            }`}
          />
        ))}
      </div>

      {/* Clickable Gallery Thumbnails */}
      <div
        ref={thumbStripRef}
        className="mt-4 flex gap-2.5 overflow-x-auto pb-2 offer-scrollbar-hide"
        aria-label="Product gallery thumbnails"
      >
        {GALLERY_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const thumbSrc = idx === 0 ? coverUrl : slide.src;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Select preview: ${slide.label}`}
              aria-current={isActive ? "true" : undefined}
              className={`shrink-0 w-20 sm:w-24 rounded-md overflow-hidden border-2 transition-all bg-white cursor-pointer ${
                isActive
                  ? "border-[#AA2022] ring-2 ring-[#F4CD6E]"
                  : "border-[#ead9b5] opacity-80 hover:opacity-100"
              }`}
            >
              <img
                src={thumbSrc}
                alt={slide.label}
                width={110}
                height={110}
                loading={idx === 0 ? undefined : "lazy"}
                className="w-full h-16 sm:h-[74px] object-cover"
              />
              <span className="block px-1 py-0.5 text-[11px] font-bold text-[#2D2621] truncate text-center bg-[#FBF5E6]">
                {slide.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Native <dialog> Lightbox for Image Zoom */}
      <dialog
        ref={dialogRef}
        onClose={() => setZoomOpen(false)}
        className="m-auto p-0 bg-transparent backdrop:bg-black/80 max-w-4xl w-[95vw] rounded-xl overflow-hidden"
        aria-label="Zoomed product preview"
      >
        <div className="relative bg-[#FBF5E6] border border-[#C49634] p-2 sm:p-4 rounded-xl">
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoomed image"
            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#1C4D34] text-white flex items-center justify-center hover:bg-[#153a27] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          {activeSlide && (
            <img
              src={activeIndex === 0 ? coverUrl : activeSlide.src}
              alt={activeSlide.alt}
              width={1024}
              height={1024}
              className="w-full max-h-[82vh] object-contain mx-auto rounded-lg bg-white"
            />
          )}
          <div className="flex items-center justify-between pt-3 px-2 text-sm text-[#2D2621]">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#C49634] bg-white hover:bg-[#f3e9d2] font-bold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <span className="font-bold text-[#1C4D34]">
              {activeSlide?.label} ({activeIndex + 1} of {total})
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#C49634] bg-white hover:bg-[#f3e9d2] font-bold cursor-pointer"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
