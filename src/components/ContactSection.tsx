"use client";

import { useState, type FormEvent } from "react";
import type { SocialLink } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

interface ContactSectionProps {
  email: string;
  location: string;
  socials: SocialLink[];
}

/**
 * Contact & Help section with clipboard copy for email, social links, and a mailto-backed composer.
 */
export function ContactSection({
  email,
  location,
  socials,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(
      senderName.trim()
        ? `Portfolio inquiry from ${senderName.trim()}`
        : "Portfolio inquiry",
    );
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="scroll-mt-20 pt-20 pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading
            eyebrow="05 / Contact & Help"
            title="Let's Talk"
            description="Have a data project, collaboration, or question? Reach out directly."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <Reveal delayMs={90}>
              <div className="rounded-2xl border border-border bg-surface/85 p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Direct Email
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-base font-semibold text-foreground underline-offset-4 hover:underline sm:text-lg"
                  >
                    {email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="cursor-pointer rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-foreground"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <p className="mt-4 border-t border-border/60 pt-4 text-sm text-muted">
                  Based in {location}.
                </p>
              </div>
            </Reveal>

            <div className="flex flex-wrap gap-3 font-mono text-xs text-muted">
              {socials.map((social, index) => (
                <Reveal key={social.label} delayMs={150 + index * 60}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-full border border-border bg-surface/85 px-4 py-2 transition-colors hover:border-accent hover:text-foreground"
                  >
                    {social.label} ↗
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delayMs={180}>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-border bg-surface/85 p-6"
            >
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Jane Doe"
                className="mt-2 w-full rounded-lg border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs uppercase tracking-wider text-muted"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a little about your data or analytics needs..."
                className="mt-2 w-full rounded-lg border border-border bg-background/80 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full bg-accent px-6 text-sm font-bold uppercase tracking-wider text-[#030b24] transition-colors hover:bg-accent-bright"
            >
              Compose Email
            </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
