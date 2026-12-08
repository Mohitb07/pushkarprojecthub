"use client";

import { useState } from "react";
import {
  MembershipModal,
  type MembershipPlan,
} from "@/components/MembershipModal";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

interface CollaborationSectionProps {
  contactEmail: string;
}

const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    name: "Monthly Membership",
    renewal: "Renewal every month",
    price: "₹5,000",
    periodUnit: "/ month",
  },
  {
    name: "Quarterly Membership",
    renewal: "Renewal every 3 months",
    price: "₹10,000",
    periodUnit: "/ 3 months",
  },
  {
    name: "Half-Yearly Membership",
    renewal: "Renewal every 6 months",
    price: "₹30,000",
    periodUnit: "/ 6 months",
  },
  {
    name: "Premium Product Promotion Package",
    price: "₹50,000",
    featured: true,
    includes: [
      "Website front-page product promotion.",
      "Dedicated product showcase.",
      "Instagram promotional posts.",
      "Instagram Stories.",
      "Sharing across available social media channels.",
      "Coordinated promotional exposure.",
    ],
  },
];

const APPLICATION_STEPS = [
  "Select your preferred membership plan.",
  "Provide your website or product name and a short description.",
  "Share your website URL and contact details.",
  "Submit your membership request for review.",
];

/**
 * Collaboration | Membership section with Rupee-denominated plan cards, application steps, and approval policy.
 */
export function CollaborationSection({
  contactEmail,
}: CollaborationSectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);

  return (
    <section id="collaboration" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading
            eyebrow="03 / Collaboration | Membership"
            title="Showcase Your Website or Product"
            description="Promote your website, digital product, or business through Pushkar Project Hub. Choose a membership plan or promotion package to request a featured showcase."
          />
        </Reveal>

        {/* Membership Plans header */}
        <Reveal delayMs={60}>
          <div className="mb-5 flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-4 w-[3px] rounded-full bg-accent"
            />
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Membership Plans
            </h3>
          </div>
        </Reveal>

        {/* Membership Plans Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MEMBERSHIP_PLANS.map((plan, index) => (
            <Reveal key={plan.name} delayMs={80 + index * 80}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                  plan.featured
                    ? "border-accent/70 bg-gradient-to-b from-surface-elevated to-surface shadow-[0_12px_36px_rgba(255,140,0,0.14)] hover:border-accent"
                    : "border-border bg-surface/85 hover:border-accent/55"
                }`}
              >
                <div>
                  <div className="flex min-h-[26px] items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Plan 0{index + 1}
                    </span>
                    {plan.featured ? (
                      <span className="rounded-full border border-accent/60 bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                        Pushkar Project Hub
                      </span>
                    ) : null}
                  </div>

                  <h4 className="mt-3 text-lg font-bold text-white">
                    {plan.name}
                  </h4>
                  {plan.renewal && (
                    <p className="mt-1 text-xs text-muted">{plan.renewal}</p>
                  )}

                  <div className="mt-6 border-t border-border/60 pt-5">
                    <p className="text-3xl font-extrabold tracking-tight text-white">
                      {plan.price}
                    </p>
                    {plan.periodUnit && (
                      <p className="mt-1 font-mono text-xs text-accent">
                        {plan.periodUnit}
                      </p>
                    )}
                  </div>
                  {plan.includes && (
                    <div className="mt-4 text-sm text-muted">
                      <p className="font-semibold text-white">Includes</p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-accent">
                        {plan.includes.map((benefit) => (
                          <li key={benefit}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan)}
                  className={`mt-6 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
                    plan.featured
                      ? "bg-accent text-[#030b24] hover:bg-accent-bright"
                      : "border border-border bg-background/70 text-white hover:border-accent hover:text-accent"
                  }`}
                >
                  <span>Select Plan</span>
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        {/* How to Apply & Approval Notice */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <Reveal delayMs={120} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-border bg-surface/85 p-6 sm:p-7">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                How to Apply
              </h3>
              <ol className="mt-5 space-y-3.5">
                {APPLICATION_STEPS.map((step, index) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/15 font-mono text-xs font-bold text-accent">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 text-sm leading-relaxed text-muted">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delayMs={200} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-blue-400/35 bg-surface-elevated/60 p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-4 w-[3px] rounded-full bg-accent"
                />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Approval &amp; Publication
                </h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                All showcase requests are subject to review and approval by
                Pushkar Project Hub. A website or product will be published only
                after approval and completion of the applicable membership
                process.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {selectedPlan ? (
        <MembershipModal
          plans={MEMBERSHIP_PLANS}
          initialPlan={selectedPlan}
          contactEmail={contactEmail}
          onClose={() => setSelectedPlan(null)}
        />
      ) : null}
    </section>
  );
}
