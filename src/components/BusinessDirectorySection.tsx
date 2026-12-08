import Link from "next/link";
import { DirectoryBusinessCard } from "@/components/DirectoryBusinessCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { directoryBusinesses } from "@/data/directory";

/**
 * Business & Services Directory section displaying featured listing cards and a View All CTA to /discovery.
 */
export function BusinessDirectorySection() {
  const previewBusinesses = directoryBusinesses.slice(0, 3);

  return (
    <section id="business-directory" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal delayMs={0}>
          <SectionHeading
            eyebrow="Directory"
            title="Business & Services Directory"
            description="Explore independent businesses and service providers featured on Pushkar Project Hub. Select a card to view its posters and videos."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {previewBusinesses.map((business, index) => (
            <Reveal key={business.slug} delayMs={80 + index * 90}>
              <DirectoryBusinessCard business={business} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/discovery"
            prefetch={true}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-accent/60 bg-accent/12 px-5 font-mono text-xs font-bold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-[#030b24]"
          >
            <span>View All</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
