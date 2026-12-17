import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { UGC_VIDEOS } from "@/data/offer-data";
import { useModalDialog } from "@/hooks/use-modal-dialog";

export function UgcVideoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useModalDialog(activeIndex !== null, () => setActiveIndex(null));
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeVideo = activeIndex !== null ? UGC_VIDEOS[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) {
      videoRef.current?.pause();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.load();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      void videoEl.play().catch(() => {
        // Browser may require explicit user play click
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + UGC_VIDEOS.length) % UGC_VIDEOS.length,
        );
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % UGC_VIDEOS.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  return (
    <section id="ugc-videos" className="mt-6" aria-label="Customer video previews">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-neutral-800 uppercase tracking-wide">
          See it in the classroom ({UGC_VIDEOS.length} videos)
        </h3>
      </div>

      <div className="flex gap-4 overflow-x-auto py-3 offer-scrollbar-hide">
        {UGC_VIDEOS.map((video, index) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative w-[114px] shrink-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff499b] rounded-md"
            aria-label={`Play ${video.title}`}
          >
            <div className="relative rounded-[6px] border-2 border-[#ff499b] p-0.5 bg-white overflow-hidden">
              <img
                src={video.thumbnail}
                alt={video.title}
                width={110}
                height={200}
                loading="lazy"
                className="w-full h-[196px] object-cover rounded-[4px]"
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow transition-transform group-hover:scale-110 group-hover:bg-white"
              >
                <Play className="w-4 h-4 fill-[#ff499b] text-[#ff499b] ml-0.5" />
              </span>
            </div>
            <span className="block pt-1.5 text-xs font-semibold text-neutral-900 truncate">
              {video.caption}
            </span>
          </button>
        ))}
      </div>

      {/* Fullscreen Video Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveIndex(null)}
        className="m-0 p-0 max-w-none max-h-none w-screen h-screen bg-black/95 text-white backdrop:bg-black/90"
      >
        {activeVideo && (
          <div className="w-full h-full flex flex-col sm:flex-row">
            {/* Sidebar Thumbnails */}
            <div className="order-2 sm:order-1 sm:w-24 bg-black/80 p-3 flex sm:flex-col items-center justify-center gap-3 overflow-auto border-t sm:border-t-0 sm:border-r border-white/10">
              {UGC_VIDEOS.map((vid, i) => {
                const isSelected = i === activeIndex;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Switch to ${vid.title}`}
                    className={`w-14 h-14 rounded-full overflow-hidden border-2 transition-all shrink-0 ${
                      isSelected
                        ? "border-[#ff1493] opacity-100 scale-110"
                        : "border-transparent opacity-60 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={vid.thumbnail}
                      alt=""
                      width={60}
                      height={60}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* Main Video Viewport */}
            <div className="order-1 sm:order-2 flex-1 relative flex items-center justify-center bg-black p-4">
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close video player"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === null ? 0 : (prev - 1 + UGC_VIDEOS.length) % UGC_VIDEOS.length,
                  )
                }
                aria-label="Previous video"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % UGC_VIDEOS.length))
                }
                aria-label="Next video"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <video
                ref={videoRef}
                key={activeVideo.src}
                controls
                playsInline
                preload="metadata"
                poster={activeVideo.poster}
                width={1080}
                height={1920}
                className="max-h-[82vh] sm:max-h-[90vh] w-auto max-w-full rounded-lg object-contain"
              >
                <source src={activeVideo.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="absolute bottom-4 left-4 right-4 text-center pointer-events-none">
                <p className="inline-block px-3 py-1 rounded-full bg-black/70 text-xs sm:text-sm font-medium text-white">
                  {activeVideo.title} — {activeVideo.caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
