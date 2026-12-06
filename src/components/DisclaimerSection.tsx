import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const PLUSIS_BANK_POINTS = [
  "All accounts and transactions are fictional or simulated.",
  "No real money is deposited, transferred or held.",
  "No actual financial claims can be made through this application.",
];

/**
 * Uncluttered two-card Disclaimer section covering ownership, independence, and PLUSIS Bank educational notice.
 */
export function DisclaimerSection() {
  return (
    <section
      id="disclaimer"
      className="scroll-mt-20 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading
            eyebrow="04 / Disclaimer"
            title="Ownership, Independence & Educational Disclaimer"
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* 1. Ownership & Independence Notice */}
          <Reveal delayMs={90}>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-surface/85 p-6 sm:p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                1. Ownership &amp; Independence Notice
              </p>

              <dl className="mt-4 grid gap-3 rounded-xl border border-border/70 bg-background/60 p-4 text-xs sm:grid-cols-2 sm:text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Owner &amp; Developer
                  </dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    Pushkar Singh Bisht
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Professional Profile
                  </dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    Data Analyst
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                <p>
                  This project is independently developed and maintained by
                  Pushkar Singh Bisht for educational and demonstration
                  purposes.
                </p>
                <p>
                  The project makes no claim that PLUSIS has granted Pushkar
                  Singh Bisht any ownership, intellectual property rights,
                  license, authorization or other rights.
                </p>
                <p>
                  The use of the name PLUSIS does not imply any ownership,
                  sponsorship, partnership or affiliation with an organization
                  named PLUSIS.
                </p>
              </div>
            </article>
          </Reveal>

          {/* 2. Educational Disclaimer — PLUSIS Bank */}
          <Reveal delayMs={180}>
            <article className="flex h-full flex-col rounded-2xl border border-border bg-surface/85 p-6 sm:p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                2. Educational Disclaimer — PLUSIS Bank
              </p>

              <p className="mt-4 text-sm font-medium leading-relaxed text-white sm:text-base">
                PLUSIS Bank is a simulated banking software project, not an
                actual financial institution.
              </p>

              <ul className="mt-5 space-y-3">
                {PLUSIS_BANK_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/55 px-4 py-3 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
