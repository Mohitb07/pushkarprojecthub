import Image from "next/image";
import Link from "next/link";
import type { DirectoryBusiness } from "@/data/directory";

interface DirectoryBusinessCardProps {
  business: DirectoryBusiness;
}

/**
 * Reusable Business & Services Directory card linking to the listing's posters and videos page.
 */
export function DirectoryBusinessCard({ business }: DirectoryBusinessCardProps) {
  return (
    <Link
      href={`/directory/${business.slug}`}
      prefetch={true}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-blue-400/35 bg-surface/85 shadow-[0_14px_40px_rgba(2,8,28,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-[0_18px_48px_rgba(255,140,0,0.16)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border/60 bg-[#030d2c]">
        <Image
          src={business.coverImage.src}
          alt={business.coverImage.alt}
          width={business.coverImage.width}
          height={business.coverImage.height}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-blue-300/40 bg-[#04143e]/90 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
          {business.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="text-lg font-bold text-white transition-colors group-hover:text-accent">
            {business.name}
          </h3>

          <p className="mt-1 text-xs font-semibold text-accent">
            {business.tagline}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {business.description}
          </p>
        </div>

        <div className="mt-5 border-t border-border/60 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {business.services.slice(0, 4).map((service) => (
              <span
                key={service}
                className="rounded-md border border-border bg-background/75 px-2.5 py-0.5 font-mono text-[11px] text-muted"
              >
                {service}
              </span>
            ))}
            {business.services.length > 4 ? (
              <span className="rounded-md border border-border bg-background/75 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                +{business.services.length - 4} more
              </span>
            ) : null}
          </div>

          <div className="mt-4 flex items-center justify-between font-mono text-xs">
            <span className="text-muted">{business.serviceArea}</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-accent transition-transform duration-300 group-hover:translate-x-1">
              <span>View Posters &amp; Videos</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
