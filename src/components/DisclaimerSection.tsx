import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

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
 * Disclaimer section covering ownership, independence, and the Business & Services Directory terms.
 */
export function DisclaimerSection() {
  return (
    <section id="disclaimer" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading
            eyebrow="04 / Disclaimer"
            title="Ownership, Independence & Directory Disclaimers"
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* 1. Ownership & Independence Notice */}
          <Reveal delayMs={90} className="lg:col-span-2">
            <article className="flex h-full flex-col rounded-2xl border border-border bg-surface/85 p-6 sm:p-7">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                1. Ownership &amp; Independence Notice
              </h3>
              <p className="mt-2 text-sm text-muted">Pushkar_Project_Hub</p>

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
                  This project is independently conceptualized, developed, and
                  maintained by{" "}
                  <strong className="text-white">Pushkar Singh Bisht</strong>{" "}
                  under{" "}
                  <strong className="text-white">Pushkar_Project_Hub</strong>{" "}
                  for educational, demonstration, development, and portfolio
                  purposes.
                </p>

                <h4 className="pt-2 font-semibold text-white">
                  Project Ownership &amp; Intellectual Property
                </h4>
                <p>
                  The original project concept, database architecture, database
                  structures, SQL scripts, stored procedures, triggers,
                  programming logic, documentation, and other original materials
                  are the intellectual work of Pushkar Singh Bisht, operating
                  under Pushkar_Project_Hub, subject to applicable third-party
                  rights and licenses.
                </p>
                <p>
                  No ownership or exclusive rights are claimed over third-party
                  software, tools, libraries, trademarks, logos, or other
                  materials belonging to their respective owners.
                </p>

                <h4 className="pt-2 font-semibold text-white">
                  Independence Declaration
                </h4>
                <p>
                  This project is independently developed and is not represented
                  as an official product, service, partnership, or undertaking
                  of any external organization unless expressly authorized in
                  writing.
                </p>
                <p>
                  All project ownership claims are limited to original materials
                  and contributions created by the project owner.
                </p>
              </div>
            </article>
          </Reveal>

          {/* 2. Business & Services Directory Disclaimer */}
          <Reveal delayMs={220} className="lg:col-span-2">
            <article className="rounded-2xl border border-border bg-surface/85 p-6 sm:p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                2. Business &amp; Services Directory Disclaimer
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
