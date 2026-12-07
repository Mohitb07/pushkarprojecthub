"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import type { DirectoryPoster, DirectoryVideo } from "@/data/directory";

interface DirectoryMediaGalleryProps {
  businessName: string;
  posters: DirectoryPoster[];
  videos: DirectoryVideo[];
}

/**
 * Sleek Video Showcase & label-free Masonry Photo Gallery with an accessible prev/next Lightbox.
 */
export function DirectoryMediaGallery({
  businessName,
  posters,
  videos,
}: DirectoryMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const activePoster =
    activeIndex !== null ? posters[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % posters.length,
        );
        return;
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + posters.length) % posters.length,
        );
        return;
      }
      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [activeIndex, posters.length]);

  return (
    <div className="space-y-14">
      {/* Sleek Label-Free Masonry Photo Gallery */}
      {posters.length > 0 ? (
        <section aria-labelledby="gallery-heading">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-4 w-[3px] rounded-full bg-accent"
              />
              <h2
                id="gallery-heading"
                className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent"
              >
                Gallery ({posters.length})
              </h2>
            </div>
            <p className="font-mono text-xs text-muted">
              Click any photo to view full screen
            </p>
          </div>

          <div className="columns-2 gap-4 space-y-4 sm:columns-3 lg:columns-4">
            {posters.map((poster, index) => (
              <Reveal
                key={poster.src}
                delayMs={(index % 4) * 75}
                className="break-inside-avoid focus-within:translate-y-0 focus-within:opacity-100 focus-within:transition-none"
              >
                <button
                  type="button"
                  aria-label={`Open ${poster.alt}`}
                  onClick={() => setActiveIndex(index)}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-blue-400/20 bg-[#030d2c] shadow-[0_10px_28px_rgba(2,8,28,0.45)] transition-all duration-300 hover:border-accent/70 hover:shadow-[0_16px_40px_rgba(255,140,0,0.16)]"
                >
                  <Image
                    src={poster.src}
                    alt={poster.alt}
                    width={poster.width}
                    height={poster.height}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#02081c]/0 transition-colors duration-300 group-hover:bg-[#02081c]/20"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 scale-90 items-center justify-center rounded-full border border-white/25 bg-[#030b24]/75 text-xs text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
                  >
                    ↗
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* Featured Videos Section */}
      <section aria-labelledby="videos-heading">
        <div className="mb-6 flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-4 w-[3px] rounded-full bg-accent"
          />
          <h2
            id="videos-heading"
            className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent"
          >
            Video Showcase ({videos.length})
          </h2>
        </div>

        {videos.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface/85 p-8 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Video Showcase
            </p>
            <p className="mt-2 text-base font-semibold text-white">
              Videos for {businessName} are coming soon
            </p>
            <p className="mt-2 text-sm text-muted">
              Promotional walkthroughs and project clips will appear here once
              uploaded.
            </p>
          </div>
        ) : (
          <div
            className={`grid gap-6 ${
              videos.length === 1 ? "max-w-3xl" : "md:grid-cols-2"
            }`}
          >
            {videos.map((video, index) => (
              <Reveal
                key={video.title}
                delayMs={(index % 4) * 75}
                className="focus-within:translate-y-0 focus-within:opacity-100 focus-within:transition-none"
              >
                <article
                  className="h-full overflow-hidden rounded-2xl border border-blue-400/35 bg-surface/85 shadow-[0_16px_44px_rgba(2,8,28,0.55)]"
                >
                  <div className="w-full bg-[#02081c]">
                    {video.embedUrl ? (
                      <iframe
                        src={video.embedUrl}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="aspect-video h-full w-full border-0"
                      />
                    ) : video.src ? (
                      <video
                        src={video.src}
                        controls
                        playsInline
                        preload="metadata"
                        className="mx-auto max-h-[520px] w-full object-contain"
                      />
                    ) : null}
                  </div>
                  <div className="border-t border-border/60 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base font-bold text-white">
                        {video.title}
                      </h3>
                      {video.duration ? (
                        <span className="font-mono text-xs text-accent">
                          {video.duration}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {video.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal with Prev / Next Navigation */}
      {activePoster && activeIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#010514]/88 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`${businessName} photo ${activeIndex + 1} of ${posters.length}`}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-blue-400/40 bg-[#05143d] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.85)] outline-none sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-mono text-xs font-semibold text-muted">
                <span className="text-white">{businessName}</span> ·{" "}
                <span className="text-accent">
                  {activeIndex + 1} / {posters.length}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background/60 text-muted transition-colors hover:border-accent hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center justify-center rounded-xl bg-[#02081c] p-2">
              <Image
                src={activePoster.src}
                alt={activePoster.alt}
                width={activePoster.width}
                height={activePoster.height}
                className="h-auto max-h-[74vh] w-auto rounded-lg object-contain"
              />
            </div>

            {posters.length > 1 ? (
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + posters.length) % posters.length,
                    )
                  }
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-border bg-background/70 px-4 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <span aria-hidden="true">←</span>
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % posters.length)
                  }
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-border bg-background/70 px-4 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Next</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
