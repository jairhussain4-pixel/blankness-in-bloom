import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_SLIDES } from "@/data/offer-data";
import { useModalDialog } from "@/hooks/use-modal-dialog";

interface ProductGalleryProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

interface SwipeOrigin {
  x: number;
  y: number;
}

const SWIPE_THRESHOLD_PX = 40;

function isInteractiveTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest("button") !== null;
}

function attachHorizontalSwipe(
  el: HTMLElement | null,
  onStep: (delta: number) => void,
  enableMouseDrag: boolean,
): () => void {
  if (!el) return () => {};
  let touchOrigin: SwipeOrigin | null = null;
  let mouseOrigin: SwipeOrigin | null = null;

  const onTouchStart = (e: TouchEvent) => {
    if (isInteractiveTarget(e.target) || e.touches.length !== 1) return;
    const touch = e.touches[0];
    if (touch) touchOrigin = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const origin = touchOrigin;
    touchOrigin = null;
    if (!origin) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - origin.x;
    const dy = touch.clientY - origin.y;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      onStep(dx < 0 ? 1 : -1);
    }
  };

  const onMouseDown = (e: MouseEvent) => {
    if (!enableMouseDrag || e.button !== 0 || isInteractiveTarget(e.target)) return;
    mouseOrigin = { x: e.clientX, y: e.clientY };
  };

  const onMouseUp = (e: MouseEvent) => {
    const origin = mouseOrigin;
    mouseOrigin = null;
    if (!origin) return;
    const dx = e.clientX - origin.x;
    const dy = e.clientY - origin.y;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      onStep(dx < 0 ? 1 : -1);
    }
  };

  const onMouseLeave = () => {
    mouseOrigin = null;
  };

  el.addEventListener("touchstart", onTouchStart, { passive: true });
  el.addEventListener("touchend", onTouchEnd, { passive: true });
  if (enableMouseDrag) {
    el.addEventListener("mousedown", onMouseDown);
    el.addEventListener("mouseup", onMouseUp);
    el.addEventListener("mouseleave", onMouseLeave);
  }

  return () => {
    el.removeEventListener("touchstart", onTouchStart);
    el.removeEventListener("touchend", onTouchEnd);
    if (enableMouseDrag) {
      el.removeEventListener("mousedown", onMouseDown);
      el.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("mouseleave", onMouseLeave);
    }
  };
}

export function ProductGallery({ activeIndex, onSelectIndex }: ProductGalleryProps) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const dialogRef = useModalDialog(zoomOpen, () => setZoomOpen(false));
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const lightboxFrameRef = useRef<HTMLDivElement | null>(null);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  const total = GALLERY_SLIDES.length;
  const activeSlide = GALLERY_SLIDES[activeIndex] ?? GALLERY_SLIDES[0];

  const goTo = (index: number) => {
    const wrapped = ((index % total) + total) % total;
    onSelectIndex(wrapped);
  };

  useEffect(() => {
    const handleStep = (delta: number) => {
      const wrapped = (((activeIndex + delta) % total) + total) % total;
      onSelectIndex(wrapped);
    };
    const cleanupMain = attachHorizontalSwipe(frameRef.current, handleStep, true);
    const cleanupLightbox = attachHorizontalSwipe(lightboxFrameRef.current, handleStep, false);
    const galleryEl = galleryRef.current;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handleStep(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleStep(1);
      }
    };

    galleryEl?.addEventListener("keydown", onKeyDown);
    return () => {
      cleanupMain();
      cleanupLightbox();
      galleryEl?.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, total, onSelectIndex]);

  useEffect(() => {
    const container = thumbStripRef.current;
    if (!container) return;
    const btn = container.children[activeIndex];
    if (btn instanceof HTMLElement && typeof container.scrollTo === "function") {
      const targetLeft =
        btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  }, [activeIndex]);

  return (
    <div ref={galleryRef} className="w-full">
      {/* Main Featured Product Frame */}
      <div
        ref={frameRef}
        className="relative aspect-square w-full rounded-lg overflow-hidden border border-[#C49634]/40 bg-[#FBF5E6] touch-pan-y select-none group"
      >
        {activeSlide && (
          <img
            src={activeSlide.src}
            alt={activeSlide.alt}
            width={1024}
            height={1024}
            draggable={false}
            fetchPriority={activeIndex === 0 ? "high" : undefined}
            className="w-full h-full object-contain bg-[#FBF5E6] select-none"
          />
        )}

        {/* Slide counter badge */}
        <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-[#1C4D34]/85 text-white text-xs font-bold pointer-events-none">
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

      {/* Clickable & Scrollable Gallery Thumbnails */}
      <div
        ref={thumbStripRef}
        className="mt-4 flex gap-2 sm:gap-2.5 overflow-x-auto pb-2 px-0.5 scroll-smooth touch-pan-x snap-x offer-scrollbar-hide"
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
              className={`snap-start shrink-0 w-[72px] sm:w-[82px] rounded-md overflow-hidden border-2 transition-all bg-white cursor-pointer ${
                isActive
                  ? "border-[#AA2022] ring-2 ring-[#F4CD6E]"
                  : "border-[#ead9b5] opacity-85 hover:opacity-100"
              }`}
            >
              <img
                src={slide.src}
                alt={slide.label}
                width={82}
                height={82}
                draggable={false}
                className="w-full aspect-square object-cover"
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
        <div
          ref={lightboxFrameRef}
          className="relative bg-[#FBF5E6] border border-[#C49634] p-2 sm:p-4 rounded-xl touch-pan-y select-none"
        >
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
              width={1024}
              height={1024}
              draggable={false}
              className="w-full max-h-[82vh] aspect-square object-contain mx-auto rounded-lg bg-white select-none"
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
