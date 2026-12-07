import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const PLUSIS_BANK_POINTS = [
  "All accounts and transactions are fictional or simulated.",
  "No real money is deposited, transferred or held.",
  "No actual financial claims can be made through this application.",
];

interface DirectoryDisclaimerItem {
  number: number;
  title: string;
  body: string;
}

const DIRECTORY_DISCLAIMER_POINTS: DirectoryDisclaimerItem[] = [
  {
    number: 1,
    title: "Independent Service Providers:",
    body: "All businesses and service providers listed in the Business & Services Directory operate independently and are not employees, agents, partners, representatives, or officially affiliated with Pushkar Project Hub.",
  },
  {
    number: 2,
    title: "No Service Responsibility:",
    body: "Pushkar Project Hub does not directly provide, manage, supervise, or guarantee any services advertised by third-party providers.",
  },
  {
    number: 3,
    title: "No Guarantee or Endorsement:",
    body: "The listing or advertisement of any business or service does not constitute an endorsement, recommendation, certification, or guarantee of its quality, reliability, pricing, or legitimacy by Pushkar Project Hub.",
  },
  {
    number: 4,
    title: "Customer Responsibility:",
    body: "Customers are advised to independently verify the service provider's identity, credentials, pricing, terms, and reputation before making any booking, payment, or agreement.",
  },
  {
    number: 5,
    title: "Payments and Disputes:",
    body: "Any transactions, payments, bookings, agreements, complaints, damages, losses, or disputes between customers and service providers are solely between the concerned parties. Pushkar Project Hub shall not be responsible for such matters, subject to applicable law.",
  },
  {
    number: 6,
    title: "No Employment or Partnership Relationship:",
    body: "Advertising on this platform does not create any employment, agency, franchise, partnership, joint venture, or other formal business relationship between Pushkar Project Hub and the advertised service providers.",
  },
  {
    number: 7,
    title: "Limitation of Liability:",
    body: "To the extent permitted by applicable law, Pushkar Project Hub shall not be liable for the actions, omissions, misconduct, negligence, service quality, or contractual obligations of independent service providers.",
  },
];

/**
 * Disclaimer section covering ownership, PLUSIS Bank educational notice, and the Business & Services Directory terms.
 */
export function DisclaimerSection() {
  return (
    <section id="disclaimer" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading
            eyebrow="04 / Disclaimer"
            title="Ownership, Independence, Educational & Directory Disclaimers"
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

          {/* 3. Business & Services Directory Disclaimer */}
          <Reveal delayMs={220} className="lg:col-span-2">
            <article className="rounded-2xl border border-border bg-surface/85 p-6 sm:p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                3. Business &amp; Services Directory Disclaimer
              </p>

              <p className="mt-4 text-sm font-medium leading-relaxed text-white sm:text-base">
                Pushkar Project Hub provides a platform for independent
                businesses, professionals, and service providers to advertise
                and promote their products and services.
              </p>

              <ol className="mt-5 grid gap-3 md:grid-cols-2">
                {DIRECTORY_DISCLAIMER_POINTS.map((item) => (
                  <li
                    key={item.number}
                    className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/55 px-4 py-3 text-sm leading-relaxed text-muted last:md:col-span-2"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/45 bg-accent/15 font-mono text-xs font-bold text-accent">
                      {item.number}
                    </span>
                    <span>
                      <strong className="font-semibold text-white">
                        {item.title}
                      </strong>{" "}
                      {item.body}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 rounded-xl border border-accent/45 bg-accent/10 px-4 py-3.5 text-sm leading-relaxed text-foreground/90">
                <strong className="font-bold text-accent">
                  Important Notice:
                </strong>{" "}
                Pushkar Project Hub acts solely as an advertising and
                promotional platform for independent businesses and service
                providers. It is not the actual provider of the services
                advertised in the Business &amp; Services Directory.
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
