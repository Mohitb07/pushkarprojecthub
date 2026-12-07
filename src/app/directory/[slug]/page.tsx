import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DirectoryMediaGallery } from "@/components/DirectoryMediaGallery";
import { Footer } from "@/components/Footer";
import {
  directoryBusinesses,
  getDirectoryBusiness,
} from "@/data/directory";
import { portfolioData } from "@/data/portfolio";

export function generateStaticParams() {
  return directoryBusinesses.map((business) => ({
    slug: business.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/directory/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const business = getDirectoryBusiness(slug);

  if (!business) {
    return {
      title: "Business Not Found",
    };
  }

  return {
    title: `${business.name} — ${business.category}`,
    description: `${business.tagline}. ${business.description}`,
    openGraph: {
      title: `${business.name} | ${portfolioData.brandPrimary} ${portfolioData.brandAccent}`,
      description: `${business.tagline} — ${business.serviceArea}`,
      images: [business.coverImage.src],
    },
  };
}

function DirectoryDetailFallback() {
  return (
    <div className="space-y-10 animate-pulse">
      <div className="grid gap-8 rounded-2xl border border-blue-400/25 bg-surface/65 p-6 sm:p-8 lg:grid-cols-12">
        <div className="aspect-[4/5] rounded-xl bg-surface-elevated/60 lg:col-span-5" />
        <div className="space-y-4 lg:col-span-7">
          <div className="h-6 w-44 rounded-full bg-surface-elevated/60" />
          <div className="h-10 w-3/4 rounded-lg bg-surface-elevated/60" />
          <div className="h-5 w-1/2 rounded-lg bg-surface-elevated/60" />
          <div className="h-24 w-full rounded-lg bg-surface-elevated/50" />
        </div>
      </div>
    </div>
  );
}

async function DirectoryBusinessContent({
  params,
}: Pick<PageProps<"/directory/[slug]">, "params">) {
  const { slug } = await params;
  const business = getDirectoryBusiness(slug);

  if (!business) {
    notFound();
  }

  return (
    <>
      {/* Business Overview Hero */}
      <section className="grid items-center gap-8 rounded-2xl border border-blue-400/35 bg-surface/85 p-6 shadow-[0_18px_50px_rgba(2,8,28,0.55)] sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-border/80 bg-[#030d2c]">
            <Image
              src={business.coverImage.src}
              alt={business.coverImage.alt}
              width={business.coverImage.width}
              height={business.coverImage.height}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-accent/50 bg-accent/12 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              {business.category}
            </span>
            <span className="rounded-full border border-blue-400/35 bg-surface-elevated/70 px-3 py-1 font-mono text-xs text-muted">
              {business.serviceArea}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {business.name}
          </h1>
          <p className="mt-2 text-base font-semibold text-accent sm:text-lg">
            {business.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {business.description}
          </p>

          {/* Services */}
          <div className="mt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">
              Services Offered
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {business.services.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-xs text-white"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Location */}
          {business.phones.length > 0 ||
          business.email ||
          business.website ||
          business.address ? (
            <div className="mt-6 border-t border-border/60 pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Direct Service Inquiry
              </p>
              <div className="mt-2.5 flex flex-wrap gap-3">
                {business.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Call {phone}</span>
                  </a>
                ))}
                {business.email ? (
                  <a
                    href={`mailto:${business.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>{business.email}</span>
                  </a>
                ) : null}
                {business.website ? (
                  <a
                    href={business.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Visit Website ↗</span>
                  </a>
                ) : null}
              </div>
              {business.address ? (
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  <span className="font-semibold text-white">Address:</span>{" "}
                  {business.address}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* Posters & Videos Showcase */}
      <div className="mt-14">
        <DirectoryMediaGallery
          businessName={business.name}
          posters={business.posters}
          videos={business.videos}
        />
      </div>

      {/* Advertising Notice */}
      <div className="mt-14 rounded-xl border border-accent/40 bg-accent/10 px-5 py-4 text-xs leading-relaxed text-foreground/90 sm:text-sm">
        <strong className="font-bold text-accent">Directory Notice:</strong>{" "}
        {business.name} is an independent service provider advertised through
        Pushkar Project Hub.{" "}
        <Link
          href="/#disclaimer"
          className="font-semibold text-white underline underline-offset-4 hover:text-accent"
        >
          Read full disclaimer
        </Link>
        .
      </div>
    </>
  );
}

export default function DirectoryDetailPage({
  params,
}: PageProps<"/directory/[slug]">) {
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
            <span>Back to Directory</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-6 sm:py-16">
        <Suspense fallback={<DirectoryDetailFallback />}>
          <DirectoryBusinessContent params={params} />
        </Suspense>
      </main>

      <Footer
        brandPrimary={portfolioData.brandPrimary}
        brandAccent={portfolioData.brandAccent}
        socials={portfolioData.socials}
      />
    </div>
  );
}
