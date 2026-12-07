"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DirectoryPoster, DirectoryVideo } from "@/data/directory";

interface DirectoryMediaGalleryProps {
  businessName: string;
  posters: DirectoryPoster[];
  videos: DirectoryVideo[];
}

/**
 * Interactive Posters & Videos showcase for a Business & Services Directory listing,
 * including a keyboard-accessible poster lightbox.
 */
export function DirectoryMediaGallery({
  businessName,
  posters,
  videos,
}: DirectoryMediaGalleryProps) {
  const [activePoster, setActivePoster] = useState<DirectoryPoster | null>(
    null,
  );
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activePoster) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActivePoster(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [activePoster]);

  return (
    <div className="space-y-14">
      {/* Posters Section */}
      <section aria-labelledby="posters-heading">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-4 w-[3px] rounded-full bg-accent"
            />
            <h2
              id="posters-heading"
              className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent"
            >
              Posters &amp; Promotional Flyers ({posters.length})
            </h2>
          </div>
          <p className="text-xs text-muted">Click any poster to inspect full size</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posters.map((poster) => (
            <button
              key={`${poster.title}-${poster.src}`}
              type="button"
              onClick={() => setActivePoster(poster)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface/85 text-left transition-all hover:border-accent/70 hover:shadow-[0_14px_36px_rgba(255,140,0,0.14)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#030d2c]">
                <Image
                  src={poster.src}
                  alt={poster.alt}
                  width={poster.width}
                  height={poster.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-border/60 p-4">
                <p className="text-sm font-bold text-white group-hover:text-accent">
                  {poster.title}
                </p>
                {poster.caption ? (
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {poster.caption}
                  </p>
                ) : null}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Videos Section */}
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
            Videos ({videos.length})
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
          <div className="grid gap-6 md:grid-cols-2">
            {videos.map((video) => (
              <article
                key={video.title}
                className="overflow-hidden rounded-2xl border border-border bg-surface/85"
              >
                <div className="aspect-video w-full bg-[#02081c]">
                  {video.embedUrl ? (
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : video.src ? (
                    <video
                      src={video.src}
                      controls
                      preload="metadata"
                      className="h-full w-full object-contain"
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
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal for Poster */}
      {activePoster ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#010514]/85 p-4 backdrop-blur-sm"
          onClick={() => setActivePoster(null)}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={activePoster.title}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-blue-400/40 bg-[#05143d] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.85)] outline-none sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-bold text-white sm:text-base">
                {activePoster.title}
              </p>
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close poster preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background/60 text-muted transition-colors hover:border-accent hover:text-white"
              >
                ✕
              </button>
            </div>
            <Image
              src={activePoster.src}
              alt={activePoster.alt}
              width={activePoster.width}
              height={activePoster.height}
              className="mx-auto h-auto max-h-[78vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
