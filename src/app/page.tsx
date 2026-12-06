import { AboutSection } from "@/components/AboutSection";
import { AdvertisementSection } from "@/components/AdvertisementSection";
import { CollaborationSection } from "@/components/CollaborationSection";
import { ContactSection } from "@/components/ContactSection";
import { DisclaimerSection } from "@/components/DisclaimerSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { portfolioData } from "@/data/portfolio";

export default function Home() {
  const linkedinUrl =
    portfolioData.socials.find((s) => s.label === "LinkedIn")?.href ??
    "https://www.linkedin.com";
  const instagramUrl =
    portfolioData.socials.find((s) => s.label === "Instagram")?.href ??
    "https://www.instagram.com";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pushkar Singh Bisht",
    jobTitle: "Data Analyst",
    url: portfolioData.siteUrl,
    email: portfolioData.email,
    knowsAbout: [
      "Power BI",
      "SQL Server",
      "Advanced Excel",
      "VBA Macros",
      "Python",
      "MIS Reporting",
      "Process Automation",
      "Data Visualization",
    ],
    sameAs: portfolioData.socials.map((social) => social.href),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar
        brandPrimary={portfolioData.brandPrimary}
        brandAccent={portfolioData.brandAccent}
        items={portfolioData.navItems}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          eyebrow={portfolioData.eyebrow}
          titlePrimary={portfolioData.heroTitlePrimary}
          titleAccent={portfolioData.heroTitleAccent}
          tagline={portfolioData.tagline}
          primaryCtaLabel={portfolioData.primaryCtaLabel}
          secondaryCtaLabel={portfolioData.secondaryCtaLabel}
        />

        <AboutSection
          fullName={portfolioData.about.fullName}
          headline={portfolioData.about.headline}
          paragraphs={portfolioData.about.paragraphs}
          education={portfolioData.about.education}
        />

        <ProjectsSection projects={portfolioData.projects} />

        <AdvertisementSection />

        <CollaborationSection contactEmail={portfolioData.email} />

        <DisclaimerSection />

        <ContactSection
          email={portfolioData.email}
          location={portfolioData.location}
          socials={portfolioData.socials}
        />
      </main>

      <Footer
        brandPrimary={portfolioData.brandPrimary}
        brandAccent={portfolioData.brandAccent}
        linkedinUrl={linkedinUrl}
        instagramUrl={instagramUrl}
      />
    </div>
  );
}
