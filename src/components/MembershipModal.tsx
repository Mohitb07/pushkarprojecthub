"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export interface MembershipPlan {
  name: string;
  renewal?: string;
  price: string;
  periodUnit?: string;
  featured?: boolean;
  includes?: string[];
}

interface MembershipModalProps {
  plans: MembershipPlan[];
  initialPlan: MembershipPlan;
  contactEmail: string;
  onClose: () => void;
}

/**
 * Accessible modal collecting the required Collaboration | Membership application fields.
 */
export function MembershipModal({
  plans,
  initialPlan,
  contactEmail,
  onClose,
}: MembershipModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [selectedPlanName, setSelectedPlanName] = useState(initialPlan.name);
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const activePlan =
    plans.find((plan) => plan.name === selectedPlanName) ?? initialPlan;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    dialogRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === dialog || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  function buildRequestSummary() {
    const price = [activePlan.price, activePlan.periodUnit].filter(Boolean).join(" ");
    const terms = [price, activePlan.renewal].filter(Boolean).join(" — ");
    return [
      `Membership Plan: ${activePlan.name} (${terms})`,
      `Website / Product Name: ${productName.trim()}`,
      `Website URL: ${websiteUrl.trim()}`,
      `Short Description: ${description.trim()}`,
      `Contact Name: ${contactName.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
    ].join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Membership Request: ${activePlan.name} — ${productName.trim()}`,
    );
    const body = encodeURIComponent(buildRequestSummary());
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildRequestSummary());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#010514]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="membership-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-blue-400/40 bg-[#05143d] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] outline-none sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Collaboration | Membership
            </p>
            <h3
              id="membership-modal-title"
              className="mt-1.5 text-xl font-bold text-white sm:text-2xl"
            >
              Request Featured Showcase
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close membership application modal"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-background/60 text-muted transition-colors hover:border-accent hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Selected Plan Summary */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/45 bg-surface-elevated/70 px-4 py-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
              Selected Plan
            </p>
            <p className="text-sm font-bold text-white sm:text-base">
              {activePlan.name}
            </p>
            {activePlan.renewal && (
              <p className="text-xs text-muted">{activePlan.renewal}</p>
            )}
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold text-white">
              {activePlan.price}
            </p>
            {activePlan.periodUnit && (
              <p className="font-mono text-xs text-accent">
                {activePlan.periodUnit}
              </p>
            )}
          </div>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-5 rounded-xl border border-blue-400/30 bg-background/60 p-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Request Ready
            </p>
            <p className="text-sm leading-relaxed text-foreground/90">
              Your email client has been opened to submit your{" "}
              <span className="font-semibold text-white">
                {activePlan.name}
              </span>{" "}
              request to{" "}
              <span className="font-semibold text-accent">{contactEmail}</span>.
              If your browser did not open a mail app, you can copy the request
              details below and send them directly.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface px-5 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
              >
                {copiedSummary ? "Copied Summary" : "Copy Request Summary"}
              </button>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-border px-5 font-mono text-xs text-muted transition-colors hover:text-white"
              >
                Edit Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {/* Step 1: Membership Plan */}
            <div>
              <label
                htmlFor="modal-plan"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                1. Preferred Membership Plan
              </label>
              <select
                id="modal-plan"
                value={selectedPlanName}
                onChange={(event) => setSelectedPlanName(event.target.value)}
                className="mt-1.5 w-full cursor-pointer rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-white focus:border-accent focus:outline-none"
              >
                {plans.map((plan) => (
                  <option key={plan.name} value={plan.name}>
                    {plan.name} — {plan.price}
                    {plan.renewal ? ` (${plan.renewal})` : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Website / Product Name & Short Description */}
            <div>
              <label
                htmlFor="modal-product-name"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                2. Website or Product Name
              </label>
              <input
                id="modal-product-name"
                type="text"
                required
                value={productName}
                onChange={(event) => setProductName(event.target.value)}
                placeholder="e.g. FinTrack Analytics"
                className="mt-1.5 w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-white placeholder:text-muted/55 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-description"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                Short Description
              </label>
              <textarea
                id="modal-description"
                rows={3}
                required
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Briefly describe your website, digital product, or business..."
                className="mt-1.5 w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-white placeholder:text-muted/55 focus:border-accent focus:outline-none"
              />
            </div>

            {/* Step 3: Website URL & Contact Details */}
            <div>
              <label
                htmlFor="modal-website-url"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                3. Website URL
              </label>
              <input
                id="modal-website-url"
                type="url"
                required
                value={websiteUrl}
                onChange={(event) => setWebsiteUrl(event.target.value)}
                placeholder="https://example.com"
                className="mt-1.5 w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-white placeholder:text-muted/55 focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="modal-contact-name"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Contact Name
                </label>
                <input
                  id="modal-contact-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(event) => setContactName(event.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-white placeholder:text-muted/55 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="block font-mono text-xs uppercase tracking-wider text-muted"
                >
                  Phone Number
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+91 9876543210"
                  className="mt-1.5 w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-white placeholder:text-muted/55 focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-email"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                Contact Email
              </label>
              <input
                id="modal-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-border bg-background/85 px-3.5 py-2.5 text-sm text-white placeholder:text-muted/55 focus:border-accent focus:outline-none"
              />
            </div>

            {/* Step 4: Review & Approval acknowledgement */}
            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border/70 bg-background/50 p-3.5 text-xs leading-relaxed text-muted">
              <input
                type="checkbox"
                required
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#ff8c00]"
              />
              <span>
                I understand all showcase requests are subject to review and
                approval by Pushkar Project Hub, and publication occurs after
                approval and completion of the applicable membership process.
              </span>
            </label>

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-border px-6 text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-accent px-7 text-xs font-bold uppercase tracking-wider text-[#030b24] transition-colors hover:bg-accent-bright"
              >
                Submit Membership Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
