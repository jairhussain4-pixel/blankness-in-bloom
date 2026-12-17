import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Volume2, VolumeX, X } from "lucide-react";
import { LONG_STORY_VIDEOS } from "@/data/offer-data";

const SWIPE_THRESHOLD_PX = 40;

export function StoryVideoCarousel() {
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [modalMuted, setModalMuted] = useState(false);

  const inlineVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const modalContentRef = useRef<HTMLDivElement | null>(null);

  const total = LONG_STORY_VIDEOS.length;
  const activeModalVideo =
    modalIndex !== null ? (LONG_STORY_VIDEOS[modalIndex] ?? null) : null;

  const closeModal = useCallback(() => {
    const modalEl = modalVideoRef.current;
    if (modalEl) {
      modalEl.pause();
      modalEl.muted = true;
    }
    setModalIndex(null);
    setUnmutedId(null);
    for (const item of LONG_STORY_VIDEOS) {
      const el = inlineVideoRefs.current[item.id];
      if (el) {
        el.muted = true;
        if (el.paused) {
          void el.play().catch(() => {});
        }
      }
    }
  }, []);

  const stepModal = useCallback(
    (delta: number) => {
      setModalIndex((prev) => (prev === null ? 0 : (((prev + delta) % total) + total) % total));
    },
    [total],
  );

  // Sync normal-view muted state (silenced whenever modal is open)
  useEffect(() => {
    for (const item of LONG_STORY_VIDEOS) {
      const el = inlineVideoRefs.current[item.id];
      if (el) {
        el.muted = modalIndex !== null || unmutedId !== item.id;
      }
    }
  }, [unmutedId, modalIndex]);

  // Lock background scroll while modal is open
  useEffect(() => {
    if (modalIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [modalIndex]);

  // Autoplay modal video on open / slide change, with muted fallback if blocked
  useEffect(() => {
    if (modalIndex === null) return;
    const el = modalVideoRef.current;
    if (!el) return;
    el.muted = modalMuted;
    el.load();
    void el.play().catch(() => {
      el.muted = true;
      setModalMuted(true);
      void el.play().catch(() => {});
    });
    // Only re-trigger load/play when active slide changes; sound button toggles el.muted directly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalIndex]);

  // Sync modal audio toggle
  useEffect(() => {
    if (modalIndex === null) return;
    const el = modalVideoRef.current;
    if (el) {
      el.muted = modalMuted;
    }
  }, [modalMuted, modalIndex]);

  // Keyboard (Escape, ArrowLeft, ArrowRight), backdrop click, and mobile swipe
  useEffect(() => {
    if (modalIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepModal(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepModal(1);
      }
    };

    const overlayEl = overlayRef.current;
    const onOverlayClick = (e: globalThis.MouseEvent) => {
      if (e.target === overlayEl) {
        closeModal();
      }
    };

    const contentEl = modalContentRef.current;
    let touchOrigin: { x: number; y: number } | null = null;
    let mouseOrigin: { x: number; y: number } | null = null;

    const onTouchStart = (e: TouchEvent) => {
      if (e.target instanceof Element && e.target.closest("button")) return;
      const touch = e.touches[0];
      if (touch && e.touches.length === 1) {
        touchOrigin = { x: touch.clientX, y: touch.clientY };
      }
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
        stepModal(dx < 0 ? 1 : -1);
      }
    };

    const onMouseDown = (e: globalThis.MouseEvent) => {
      if (e.button !== 0 || (e.target instanceof Element && e.target.closest("button"))) return;
      mouseOrigin = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = (e: globalThis.MouseEvent) => {
      const origin = mouseOrigin;
      mouseOrigin = null;
      if (!origin) return;
      const dx = e.clientX - origin.x;
      const dy = e.clientY - origin.y;
      if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
        stepModal(dx < 0 ? 1 : -1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    overlayEl?.addEventListener("click", onOverlayClick);
    contentEl?.addEventListener("touchstart", onTouchStart, { passive: true });
    contentEl?.addEventListener("touchend", onTouchEnd, { passive: true });
    contentEl?.addEventListener("mousedown", onMouseDown);
    contentEl?.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      overlayEl?.removeEventListener("click", onOverlayClick);
      contentEl?.removeEventListener("touchstart", onTouchStart);
      contentEl?.removeEventListener("touchend", onTouchEnd);
      contentEl?.removeEventListener("mousedown", onMouseDown);
      contentEl?.removeEventListener("mouseup", onMouseUp);
    };
  }, [modalIndex, closeModal, stepModal]);

  const handleOpenModal = (index: number) => {
    setUnmutedId(null);
    setModalMuted(false);
    setModalIndex(index);
  };

  const handleToggleInlineSound = (e: MouseEvent<HTMLButtonElement>, id: string) => {
    e.stopPropagation();
    const nextUnmuted = unmutedId === id ? null : id;
    for (const item of LONG_STORY_VIDEOS) {
      const el = inlineVideoRefs.current[item.id];
      if (!el) continue;
      const shouldUnmute = item.id === nextUnmuted;
      el.muted = !shouldUnmute;
      if (shouldUnmute && el.paused) {
        void el.play().catch(() => {});
      }
    }
    setUnmutedId(nextUnmuted);
  };

  const handleToggleModalSound = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const el = modalVideoRef.current;
    const nextMuted = !modalMuted;
    if (el) {
      el.muted = nextMuted;
      if (!nextMuted && el.paused) {
        void el.play().catch(() => {});
      }
    }
    setModalMuted(nextMuted);
  };

  return (
    <section id="story-videos" className="mt-5" aria-label="Full storybook preview videos">
      <h3 className="text-xs sm:text-sm font-bold text-[#1C4D34] uppercase tracking-wide mb-2.5">
        SEE THE BOOK IN REAL LIFE (3 FULL VIDEOS)
      </h3>

      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:overflow-visible offer-scrollbar-hide">
        {LONG_STORY_VIDEOS.map((video, index) => {
          const isSoundOn = modalIndex === null && unmutedId === video.id;
          return (
            <div
              key={video.id}
              className="shrink-0 w-[68vw] sm:w-[240px] md:w-full snap-start flex flex-col"
            >
              <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden border-2 border-[#C83232]/30 shadow-md bg-black group">
                <video
                  ref={(node) => {
                    inlineVideoRefs.current[video.id] = node;
                  }}
                  src={video.src}
                  poster={video.poster}
                  aria-label={video.title}
                  autoPlay
                  muted={!isSoundOn}
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover"
                />

                {/* Clickable video surface to open expanded modal */}
                <button
                  type="button"
                  onClick={() => handleOpenModal(index)}
                  aria-label={`Expand ${video.label}`}
                  className="absolute inset-0 z-0 bg-transparent cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4CD6E]"
                />

                {/* Discreet corner expand icon */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-black/55 text-white flex items-center justify-center backdrop-blur-sm opacity-85 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>

                {/* Sound toggle button (never opens modal) */}
                <button
                  type="button"
                  onClick={(e) => handleToggleInlineSound(e, video.id)}
                  aria-pressed={isSoundOn}
                  aria-label={isSoundOn ? `Mute ${video.label}` : `Unmute ${video.label}`}
                  className="absolute bottom-3 right-3 z-10 bg-black/65 hover:bg-black/80 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {isSoundOn ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#F4CD6E]" aria-hidden="true" />
                      <span>Sound On</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tap for Sound</span>
                    </>
                  )}
                </button>
              </div>

              <span className="mt-2 text-xs sm:text-sm font-bold text-[#1C4D34] text-center">
                {video.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Expanded / Fullscreen Vertical 9:16 Modal Overlay */}
      {activeModalVideo && modalIndex !== null && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Expanded video: ${activeModalVideo.label}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
        >
          {/* Close button (X) top-right */}
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close expanded video"
            className="fixed top-4 right-4 z-30 w-10 h-10 rounded-full bg-white/15 hover:bg-[#AA2022] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left navigation arrow (<) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepModal(-1);
            }}
            aria-label="Previous video"
            className="fixed left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-[#AA2022] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right navigation arrow (>) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepModal(1);
            }}
            aria-label="Next video"
            className="fixed right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/60 hover:bg-[#AA2022] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Vertical 9:16 video spotlight frame */}
          <div
            ref={modalContentRef}
            className="relative aspect-[9/16] w-[min(84vw,calc(84vh*9/16))] max-w-[420px] rounded-2xl overflow-hidden bg-black border border-white/20 shadow-2xl flex items-center justify-center touch-pan-y select-none"
          >
            <video
              ref={modalVideoRef}
              key={activeModalVideo.src}
              src={activeModalVideo.src}
              poster={activeModalVideo.poster}
              aria-label={activeModalVideo.title}
              autoPlay
              muted={modalMuted}
              loop
              playsInline
              className="w-full h-full object-contain bg-black"
            />

            {/* Discreet position indicator (1 / 3, 2 / 3, 3 / 3) */}
            <div className="pointer-events-none absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-black/65 text-white text-xs font-bold backdrop-blur-sm">
              {modalIndex + 1} / {total}
            </div>

            {/* Modal video label */}
            <div className="pointer-events-none absolute bottom-3 left-3 z-20 px-3 py-1.5 rounded-full bg-black/65 text-white text-xs font-bold backdrop-blur-sm max-w-[55%] truncate">
              {activeModalVideo.label}
            </div>

            {/* Modal sound control button */}
            <button
              type="button"
              onClick={handleToggleModalSound}
              aria-pressed={!modalMuted}
              aria-label={modalMuted ? "Unmute expanded video" : "Mute expanded video"}
              className="absolute bottom-3 right-3 z-20 bg-black/75 hover:bg-black/90 text-white text-xs font-semibold px-3.5 py-2 rounded-full border border-white/25 backdrop-blur-sm flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {modalMuted ? (
                <>
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                  <span>Tap for Sound</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#F4CD6E]" aria-hidden="true" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
