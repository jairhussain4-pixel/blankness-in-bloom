import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_SLIDES } from "@/data/offer-data";
import { useModalDialog } from "@/hooks/use-modal-dialog";

interface ProductGalleryProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function ProductGallery({ activeIndex, onSelectIndex }: ProductGalleryProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useModalDialog(zoomOpen, () => setZoomOpen(false));
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  const total = GALLERY_SLIDES.length;
  const activeSlide = GALLERY_SLIDES[activeIndex] ?? GALLERY_SLIDES[0];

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
      {/* Main Featured Product Frame */}
      <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-[#C49634]/40 bg-white group">
        {activeSlide && (
          <img
            src={activeSlide.src}
            alt={activeSlide.alt}
            width={1082}
            height={1400}
            fetchPriority={activeIndex === 0 ? "high" : undefined}
            className="w-full h-full object-contain bg-[#FBF5E6]"
          />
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
                src={slide.src}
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
              src={activeSlide.src}
              alt={activeSlide.alt}
              width={1082}
              height={1400}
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
