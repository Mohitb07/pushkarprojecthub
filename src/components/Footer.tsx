import Image from "next/image";

interface FooterProps {
  brandPrimary: string;
  brandAccent: string;
  linkedinUrl: string;
  instagramUrl: string;
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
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
  );
}

/**
 * Portfolio footer with the Pushkar Project Hub logo, copyright notice, LinkedIn & Instagram icons, and back-to-top anchor.
 */
export function Footer({
  brandPrimary,
  brandAccent,
  linkedinUrl,
  instagramUrl,
}: FooterProps) {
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

          <p className="max-w-md leading-relaxed">
            © 2026{" "}
            <span className="font-semibold text-white">
              Pushkar Singh Bisht
            </span>
            {" · "}
            <span className="font-semibold text-white">
              {brandPrimary}
            </span>{" "}
            <span className="font-semibold text-accent">{brandAccent}</span>.
            All rights reserved, subject to applicable third-party rights.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/85 text-white/85 transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedInIcon />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/85 text-white/85 transition-colors hover:border-accent hover:text-accent"
            >
              <InstagramIcon />
            </a>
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
