import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Volume2, X } from "lucide-react";
import { STORY_VIDEOS } from "@/data/offer-data";
import { useModalDialog } from "@/hooks/use-modal-dialog";

export function StoryVideoCarousel() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [videoMissing, setVideoMissing] = useState(false);
  const dialogRef = useModalDialog(activeIndex !== null, () => setActiveIndex(null));
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const total = STORY_VIDEOS.length;
  const activeVideo = activeIndex !== null ? (STORY_VIDEOS[activeIndex] ?? null) : null;

  const openVideo = (index: number) => {
    setVideoMissing(false);
    setActiveIndex(index);
  };

  const stepVideo = (delta: number) => {
    setVideoMissing(false);
    setActiveIndex((prev) => (prev === null ? 0 : (((prev + delta) % total) + total) % total));
  };

  useEffect(() => {
    if (activeIndex === null) {
      videoRef.current?.pause();
      return;
    }
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = false;
    videoEl.load();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      void videoEl.play().catch(() => {
        // User can tap native play control if browser blocks unmuted autoplay
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setVideoMissing(false);
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
      } else if (e.key === "ArrowRight") {
        setVideoMissing(false);
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, total]);

  return (
    <section id="story-videos" className="mt-5" aria-label="Storybook video previews">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs sm:text-sm font-bold text-[#1C4D34] uppercase tracking-wide">
          See the book in real life ({total} videos)
        </h3>
      </div>

      {/* Horizontal Swipeable Row of 5 Vertical 9:16 Video Cards */}
      <div className="flex gap-3 overflow-x-auto pb-2 px-0.5 snap-x touch-pan-x scroll-smooth offer-scrollbar-hide">
        {STORY_VIDEOS.map((video, index) => (
          <button
            key={video.id}
            type="button"
            onClick={() => openVideo(index)}
            aria-label={`Play video: ${video.title}`}
            className="snap-start shrink-0 w-[108px] sm:w-[116px] text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AA2022] rounded-xl"
          >
            <div className="relative aspect-[9/16] w-full rounded-xl overflow-hidden border-2 border-[#AA2022]/85 ring-2 ring-[#F4CD6E]/75 bg-[#FBF5E6] shadow-sm transition-all group-hover:border-[#AA2022] group-hover:ring-[#C49634]">
              <img
                src={video.poster}
                alt={video.title}
                width={270}
                height={480}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-[#C49634] flex items-center justify-center shadow-md transition-transform group-hover:scale-110"
              >
                <Play className="w-4 h-4 fill-[#AA2022] text-[#AA2022] ml-0.5" />
              </span>
            </div>
            <span className="block pt-1.5 text-xs font-bold text-[#2D2621] truncate text-center">
              {video.caption}
            </span>
          </button>
        ))}
      </div>

      {/* Vertical 9:16 Video Modal Player (plays with sound) */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveIndex(null)}
        className="m-auto p-0 bg-transparent backdrop:bg-black/85 max-w-md w-[94vw] rounded-2xl overflow-hidden"
        aria-label="Vertical video player"
      >
        {activeVideo && (
          <div className="relative bg-[#14100E] border border-[#C49634]/60 rounded-2xl p-3 text-white">
            <div className="flex items-center justify-between gap-2 pb-2.5 px-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#F4CD6E] truncate">
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{activeVideo.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close video player"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#AA2022] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[9/16] w-full max-h-[74vh] mx-auto rounded-xl overflow-hidden bg-black">
              {!videoMissing ? (
                <video
                  ref={videoRef}
                  key={activeVideo.src}
                  src={activeVideo.src}
                  controls
                  playsInline
                  preload="metadata"
                  poster={activeVideo.poster}
                  width={1080}
                  height={1920}
                  onError={() => setVideoMissing(true)}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="relative w-full h-full">
                  <img
                    src={activeVideo.poster}
                    alt={activeVideo.title}
                    width={540}
                    height={960}
                    className="w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center bg-black/50">
                    <span className="px-3 py-1 rounded-full bg-[#AA2022] text-white text-xs font-bold mb-2">
                      Ready for Video Upload
                    </span>
                    <p className="text-sm font-bold text-white">{activeVideo.caption}</p>
                    <p className="mt-1 text-xs text-white/80 break-all">{activeVideo.src}</p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => stepVideo(-1)}
                aria-label="Previous video"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-[#AA2022] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => stepVideo(1)}
                aria-label="Next video"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-[#AA2022] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-3">
              {STORY_VIDEOS.map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => openVideo(idx)}
                  aria-label={`Select video ${idx + 1}: ${vid.caption}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? "w-6 bg-[#F4CD6E]" : "w-2 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
