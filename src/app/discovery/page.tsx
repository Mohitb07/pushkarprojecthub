import type { Metadata } from "next";
import Link from "next/link";
import { DiscoveryBrowser } from "@/components/DiscoveryBrowser";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { directoryBusinesses } from "@/data/directory";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Discovery — Business & Services Directory",
  description:
    "Browse all independent businesses, digital products, and service providers featured on Pushkar Project Hub.",
  openGraph: {
    title: `Discovery — Business & Services Directory | ${portfolioData.brandPrimary} ${portfolioData.brandAccent}`,
    description:
      "Browse all independent businesses and service providers featured on Pushkar Project Hub.",
  },
};

export default function DiscoveryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Subpage Header */}
      <header className="sticky top-0 z-40 border-b border-blue-400/35 bg-[#030d2b]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
          <Link
            href="/"
            className="text-base font-extrabold uppercase tracking-wide sm:text-lg"
          >
            <span className="text-white">{portfolioData.brandPrimary} </span>
            <span className="text-accent">{portfolioData.brandAccent}</span>
          </Link>

          <Link
            href="/#business-directory"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/85 px-4 py-1.5 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Discovery"
          title="All Business & Services Listings"
          description="Browse every featured business and service provider. Click any card to view its full posters, videos, and contact details."
        />

        <DiscoveryBrowser businesses={directoryBusinesses} />

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4 text-xs leading-relaxed text-foreground/90 sm:text-sm">
          <p>
            <strong className="font-bold text-accent">
              Want to feature your business?
            </strong>{" "}
            Choose a Collaboration membership plan on the home page to submit
            your listing.
          </p>
          <Link
            href="/#collaboration"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#030b24] transition-colors hover:bg-accent-bright"
          >
            <span>View Plans</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>

      <Footer
        brandPrimary={portfolioData.brandPrimary}
        brandAccent={portfolioData.brandAccent}
        socials={portfolioData.socials}
      />
    </div>
  );
}
