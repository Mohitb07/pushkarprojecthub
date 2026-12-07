import Image from "next/image";
import type { EducationItem, PlatformAbout } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ToolLogos } from "@/components/ToolLogos";

interface AboutSectionProps {
  fullName: string;
  headline: string;
  paragraphs: string[];
  platform: PlatformAbout;
  education: EducationItem[];
}

/**
 * Single-page About Me section presenting Pushkar Singh Bisht's bio, tool logos,
 * Pushkar_Project_Hub mission & overview, and education history.
 */
export function AboutSection({
  fullName,
  headline,
  paragraphs,
  platform,
  education,
}: AboutSectionProps) {
  const headlineItems = headline.split("|").map((item) => item.trim());

  return (
    <section
      id="about"
      className="scroll-mt-20 py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading eyebrow="01 / About Me" title={fullName} />
        </Reveal>

        {/* Profile portrait + headline & bio */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <Reveal delayMs={60} className="lg:col-span-4">
            <div className="relative mx-auto h-full max-w-xs overflow-hidden rounded-2xl border border-blue-400/35 bg-surface/85 p-2 shadow-[0_14px_40px_rgba(2,8,28,0.55)] lg:max-w-none">
              <div className="relative aspect-[3/4] h-full w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/pushkar-profile.jpg"
                  alt={`${fullName} — Data Analyst`}
                  width={766}
                  height={1024}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#030b24]/60 to-transparent"
                />
              </div>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 h-1 w-10 rounded-full bg-accent shadow-[0_0_10px_rgba(255,140,0,0.75)]"
              />
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-8">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-border bg-surface/85 p-6 shadow-[0_12px_36px_rgba(2,8,28,0.45)] sm:p-8">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-semibold leading-relaxed text-white sm:text-base">
                {headlineItems.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-accent">
                        |
                      </span>
                    ) : null}
                    <span>{item}</span>
                  </span>
                ))}
              </p>

              <div className="mt-6 space-y-4 border-t border-border/60 pt-6 text-base leading-relaxed text-muted">
                {paragraphs.map((paragraph, index) => (
                  <Reveal key={index} delayMs={160 + index * 70}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Tool logos */}
        <ToolLogos />

        {/* About Pushkar_Project_Hub subsection */}
        <div className="mt-14">
          <Reveal delayMs={0}>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-4 w-[3px] rounded-full bg-accent"
                />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  {platform.title}
                </h3>
              </div>
              <span className="inline-flex rounded-full border border-blue-400/40 bg-surface-elevated/70 px-3 py-1 font-mono text-[11px] font-medium text-muted">
                Founded · {platform.foundedDate}
              </span>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="rounded-2xl border border-border bg-surface/85 p-6 shadow-[0_12px_36px_rgba(2,8,28,0.45)] sm:p-7">
              <p className="text-base leading-relaxed text-foreground/95">
                {platform.intro}
              </p>
              <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent sm:text-sm">
                {platform.missionHeading}
              </p>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platform.pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delayMs={90 + index * 60}>
                <article className="flex h-full flex-col rounded-2xl border border-border bg-surface/85 p-5 transition-colors hover:border-accent/55">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-accent">
                      0{index + 1}
                    </span>
                    <h4 className="text-base font-bold text-white">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            ))}

            <Reveal delayMs={390}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-accent/55 bg-gradient-to-b from-surface-elevated/90 to-surface p-5 shadow-[0_10px_30px_rgba(255,140,0,0.1)]">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-accent">
                    {platform.motto}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-foreground/95">
                    {platform.vision}
                  </p>
                </div>
                <p className="mt-4 border-t border-border/60 pt-3 text-xs font-semibold text-white">
                  {platform.attribution}
                </p>
              </article>
            </Reveal>
          </div>
        </div>

        {/* Education subsection */}
        <div className="mt-14">
          <Reveal delayMs={0}>
            <div className="mb-6 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-4 w-[3px] rounded-full bg-accent"
              />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Education
              </h3>
            </div>
          </Reveal>

          <div className="space-y-5">
            {education.map((item, index) => (
              <Reveal
                key={`${item.institution}-${item.period}`}
                delayMs={index * 100}
              >
                <article className="rounded-2xl border border-border bg-surface/85 p-6 transition-colors hover:border-accent/55">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h4 className="text-lg font-bold text-white">
                        {item.institution}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-foreground/90">
                        {item.degree}
                      </p>
                    </div>
                    <span className="inline-flex w-fit shrink-0 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
                      {item.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-y border-border/50 py-3 text-xs sm:text-sm">
                    <p className="text-muted">
                      <span className="font-semibold text-white">Grade:</span>{" "}
                      {item.grade}
                    </p>
                    {item.activities ? (
                      <p className="text-muted">
                        <span className="font-semibold text-white">
                          Activities and societies:
                        </span>{" "}
                        {item.activities}
                      </p>
                    ) : null}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
