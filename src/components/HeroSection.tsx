import Image from "next/image";
import { Reveal } from "@/components/Reveal";

interface HeroSectionProps {
  eyebrow: string;
  titlePrimary: string;
  titleAccent: string;
  tagline: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

/**
 * Responsive Hero section matching the Pushkar Project Hub dark-blue & orange visual identity.
 */
export function HeroSection({
  eyebrow,
  titlePrimary,
  titleAccent,
  tagline,
  primaryCtaLabel,
  secondaryCtaLabel,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center py-12 sm:py-16"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-5 sm:px-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10">
        {/* Copy block */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
          <Reveal delayMs={0}>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-5 w-[3px] rounded-full bg-accent shadow-[0_0_10px_rgba(255,140,0,0.65)]"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/95 sm:text-sm">
                {eyebrow}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={90}>
            <h1 className="mt-4 text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-white">{titlePrimary} </span>
              <span className="text-accent">{titleAccent}</span>
            </h1>
          </Reveal>

          <Reveal delayMs={180}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {tagline}
            </p>
          </Reveal>
        </div>

        {/* Workspace visual */}
        <Reveal
          delayMs={150}
          className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1"
        >
          <Image
            src="/images/hero-workspace.png"
            alt="Data analyst workspace showing a laptop with blue and orange analytics dashboards and a Data Analyst mug"
            width={1376}
            height={768}
            priority
            className="mx-auto h-auto w-full max-w-2xl object-contain"
          />
        </Reveal>

        {/* CTAs: sit below visual on mobile, and below copy on desktop */}
        <Reveal
          delayMs={260}
          className="flex flex-wrap items-center gap-7 sm:gap-10 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start"
        >
          <a
            href="#contact"
            className="group relative inline-flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/80 bg-[#041136]/75 text-center transition-all duration-300 hover:border-accent hover:shadow-[0_0_28px_rgba(255,140,0,0.3)]"
          >
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-10 w-10 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
            />
            <span className="relative z-10 px-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
              {primaryCtaLabel}
            </span>
          </a>

          <a
            href="#projects"
            className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:text-accent"
          >
            <span>{secondaryCtaLabel}</span>
            <span
              aria-hidden="true"
              className="text-lg leading-none text-accent transition-transform duration-300 group-hover:translate-x-1.5"
            >
              →
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
