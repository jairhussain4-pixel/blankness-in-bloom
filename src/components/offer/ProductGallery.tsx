import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/offer-data";
import { useModalDialog } from "@/hooks/use-modal-dialog";

export function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useModalDialog(zoomOpen, () => setZoomOpen(false));
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  const total = GALLERY_IMAGES.length;
  const activeImage = GALLERY_IMAGES[activeIndex] ?? GALLERY_IMAGES[0];

  const goTo = (index: number) => {
    const wrapped = ((index % total) + total) % total;
    setActiveIndex(wrapped);
  };

  useEffect(() => {
    const container = thumbStripRef.current;
    if (!container) return;
    const btn = container.children[activeIndex];
    if (btn instanceof HTMLElement) {
      btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeIndex]);

  return (
    <div className="w-full">
      {/* Main Featured Image */}
      <div className="relative aspect-square w-full bg-[#f8f8f8] rounded-lg overflow-hidden border border-black/10 group">
        {activeImage && (
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            width={1024}
            height={1024}
            fetchPriority={activeIndex === 0 ? "high" : undefined}
            className="w-full h-full object-contain bg-white"
          />
        )}

        {/* Slide counter badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-xs font-semibold">
          {activeIndex + 1} / {total}
        </div>

        {/* Zoom trigger */}
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Zoom product image"
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 border border-black/10 shadow-sm flex items-center justify-center text-neutral-800 hover:text-[#ff499b] transition-colors"
        >
          <Expand className="w-4 h-4" />
        </button>

        {/* Prev / Next arrows */}
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous image"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-black/10 shadow flex items-center justify-center text-neutral-800 hover:bg-[#ff499b] hover:text-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next image"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 border border-black/10 shadow flex items-center justify-center text-neutral-800 hover:bg-[#ff499b] hover:text-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Dots (mirrors Shopify slick dots style) */}
      <div className="flex items-center justify-center gap-1.5 mt-4">
        {GALLERY_IMAGES.slice(0, 6).map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`View slide ${i + 1}`}
            className={`h-2 rounded-[3px] transition-all ${
              activeIndex === i ? "w-5 bg-[#ff499b]" : "w-2 bg-[#d9d9d9] hover:bg-neutral-400"
            }`}
          />
        ))}
      </div>

      {/* Full 51-image Thumbnail Strip */}
      <div
        ref={thumbStripRef}
        className="mt-4 flex gap-2 overflow-x-auto pb-2 offer-scrollbar-hide"
        aria-label="Product gallery thumbnails"
      >
        {GALLERY_IMAGES.map((img, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Select preview image ${idx + 1}`}
              aria-current={isActive ? "true" : undefined}
              className={`shrink-0 w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-md overflow-hidden border-2 transition-all bg-white ${
                isActive ? "border-[#ff499b] ring-2 ring-[#ff499b]/30" : "border-black/10 opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                width={110}
                height={110}
                loading={idx < 6 ? undefined : "lazy"}
                fetchPriority={idx > 0 && idx < 6 ? "low" : undefined}
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </div>

      {/* Native <dialog> Lightbox for Image Zoom */}
      <dialog
        ref={dialogRef}
        onClose={() => setZoomOpen(false)}
        className="m-auto p-0 bg-transparent backdrop:bg-black/80 max-w-4xl w-[95vw] rounded-xl overflow-hidden"
      >
        <div className="relative bg-white p-2 sm:p-4 rounded-xl">
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoomed image"
            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black"
          >
            <X className="w-5 h-5" />
          </button>
          {activeImage && (
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              width={1024}
              height={1024}
              className="w-full max-h-[82vh] object-contain mx-auto"
            />
          )}
          <div className="flex items-center justify-between pt-3 px-2 text-sm text-neutral-600">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-black/15 hover:border-[#ff499b]"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <span>
              Image {activeIndex + 1} of {total}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-black/15 hover:border-[#ff499b]"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
