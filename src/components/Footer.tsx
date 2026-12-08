import Image from "next/image";
import type { ReactNode } from "react";
import type { SocialLink } from "@/data/portfolio";

interface FooterProps {
  brandPrimary: string;
  brandAccent: string;
  socials: SocialLink[];
}

const SOCIAL_ICONS: Record<string, ReactNode> = {
  LinkedIn: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  ),
  Instagram: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Telegram: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M21.4 3.4 2.7 10.6c-1.3.5-1.3 1.3-.2 1.6l4.8 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .8-.2 1.1-.5l2.7-2.6 5.5 4.1c1 .6 1.7.3 2-.9l3.3-15.6c.4-1.4-.5-2-1.1-1.3ZM9.3 14.3l8.9-5.6c.4-.3.8-.1.5.2l-7.2 6.5-.3 3.2-1.9-4.3Z" />
    </svg>
  ),
};

/**
 * Portfolio footer with the Pushkar Project Hub logo, copyright notice, social icons, and back-to-top anchor.
 */
export function Footer({ brandPrimary, brandAccent, socials }: FooterProps) {
  return (
    <footer className="border-t border-blue-400/25 pt-10 pb-14 sm:pt-12 sm:pb-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-xs text-muted md:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <a
            href="#top"
            className="inline-flex shrink-0 items-center rounded-xl bg-white px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-1 ring-blue-400/35 transition-transform hover:scale-[1.02]"
          >
            <Image
              src="/images/pushkar-project-hub-logo.png"
              alt="Pushkar Project Hub — SQL, Data & Analytics, Projects, Learning"
              width={902}
              height={602}
              className="h-14 w-auto object-contain"
            />
          </a>

          <div className="max-w-lg space-y-2 leading-relaxed">
            <p className="font-semibold text-white">
              © 2026 Pushkar Project Hub. All Rights Reserved.
            </p>
            <p>
              <span className="font-semibold text-white">
                {brandPrimary} {brandAccent}™
              </span>{" "}
              is a brand owned by Pushkar Singh Bisht.
            </p>
            <p>
              All original content, designs, graphics and materials on this
              website are protected by applicable copyright laws. Unauthorised
              copying, reproduction or commercial use is prohibited.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/85 text-white/85 transition-colors hover:border-accent hover:text-accent"
              >
                {SOCIAL_ICONS[social.label] ?? social.label.slice(0, 2)}
              </a>
            ))}
          </div>

          <a
            href="#top"
            className="shrink-0 font-mono text-white/90 transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
