import { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import { LONG_STORY_VIDEOS } from "@/data/offer-data";

export function StoryVideoCarousel() {
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    for (const item of LONG_STORY_VIDEOS) {
      const el = videoRefs.current[item.id];
      if (el) {
        el.muted = unmutedId !== item.id;
      }
    }
  }, [unmutedId]);

  const handleTogglePlay = (id: string) => {
    const el = videoRefs.current[id];
    if (!el) return;
    if (el.paused) {
      void el.play().catch(() => {});
      setPausedMap((prev) => ({ ...prev, [id]: false }));
    } else {
      el.pause();
      setPausedMap((prev) => ({ ...prev, [id]: true }));
    }
  };

  const handleToggleSound = (id: string) => {
    const nextUnmuted = unmutedId === id ? null : id;
    for (const item of LONG_STORY_VIDEOS) {
      const el = videoRefs.current[item.id];
      if (!el) continue;
      const shouldUnmute = item.id === nextUnmuted;
      el.muted = !shouldUnmute;
      if (shouldUnmute && el.paused) {
        void el.play().catch(() => {});
        setPausedMap((prev) => ({ ...prev, [id]: false }));
      }
    }
    setUnmutedId(nextUnmuted);
  };

  return (
    <section id="story-videos" className="mt-5" aria-label="Full storybook preview videos">
      <h3 className="text-xs sm:text-sm font-bold text-[#1C4D34] uppercase tracking-wide mb-2.5">
        SEE THE BOOK IN REAL LIFE (3 FULL VIDEOS)
      </h3>

      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:overflow-visible offer-scrollbar-hide">
        {LONG_STORY_VIDEOS.map((video) => {
          const isSoundOn = unmutedId === video.id;
          const isPaused = pausedMap[video.id] === true;
          return (
            <div
              key={video.id}
              className="shrink-0 w-[68vw] sm:w-[240px] md:w-full snap-start flex flex-col"
            >
              <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden border-2 border-[#C83232]/30 shadow-md bg-black">
                <video
                  ref={(node) => {
                    videoRefs.current[video.id] = node;
                  }}
                  src={video.src}
                  poster={video.poster}
                  aria-label={video.title}
                  autoPlay
                  muted={!isSoundOn}
                  loop
                  playsInline
                  preload="metadata"
                  onPause={() => setPausedMap((prev) => ({ ...prev, [video.id]: true }))}
                  onPlay={() => setPausedMap((prev) => ({ ...prev, [video.id]: false }))}
                  className="w-full h-full object-cover"
                />

                {/* Click overlay to toggle play/pause cleanly */}
                <button
                  type="button"
                  onClick={() => handleTogglePlay(video.id)}
                  aria-label={isPaused ? `Play ${video.label}` : `Pause ${video.label}`}
                  className="absolute inset-0 z-0 bg-transparent cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4CD6E]"
                />

                {isPaused && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg"
                  >
                    <Play className="w-5 h-5 fill-[#AA2022] text-[#AA2022] ml-0.5" />
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => handleToggleSound(video.id)}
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
    </section>
  );
}
