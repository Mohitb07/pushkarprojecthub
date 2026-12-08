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
 * Pushkar_Project_Hub company overview, and education history.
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

        <Reveal className="mt-14">
          <section
            aria-labelledby="company-about-heading"
            className="rounded-2xl border border-border bg-surface/85 p-6 shadow-[0_12px_36px_rgba(2,8,28,0.45)] sm:p-8"
          >
            <header className="text-center">
              <h3 id="company-about-heading" className="break-words text-2xl font-bold text-white sm:text-3xl">
                {platform.brand}
              </h3>
              <p className="mt-3 inline-flex rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent">
                Main Brand
              </p>
              <p className="mt-3 text-muted">Owned by {platform.owner}</p>
              <p className="mt-1 text-sm text-muted">
                Founded on <time dateTime="2026-12-06">{platform.foundedDate}</time>
              </p>
            </header>

            <div className="mt-6 border-y border-border/60 py-6">
              <h4 className="text-lg font-bold text-white">Business activities</h4>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/95 marker:text-accent">
                {platform.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </div>

            <dl className="mt-6 space-y-3 text-muted">
              <div>
                <dt className="inline font-semibold text-white">Legal structure</dt>{" "}
                <dd className="inline">{platform.legalStructure}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-white">Owner</dt>{" "}
                <dd className="inline">{platform.owner}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-white">Brand</dt>{" "}
                <dd className="inline">{platform.brand}</dd>
              </div>
            </dl>
          </section>
        </Reveal>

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
