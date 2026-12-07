import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = `${portfolioData.brandPrimary} ${portfolioData.brandAccent} — Pushkar Singh Bisht | ${portfolioData.eyebrow}`;
const siteDescription =
  "Personal portfolio of Pushkar Singh Bisht (Data Analyst). Showcasing MIS reporting, dashboard development, database solutions, and automation in SQL Server, Power BI, Advanced Excel, VBA Macros, and Python.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${portfolioData.brandPrimary} ${portfolioData.brandAccent}`,
  },
  description: siteDescription,
  keywords: [
    "Pushkar Singh Bisht",
    "Pushkar Project Hub",
    "Data Analyst",
    "MIS Reporting",
    "Dashboard Development",
    "Power BI",
    "SQL Server",
    "Advanced Excel",
    "VBA Macros",
    "Process Automation",
    "Data Visualization",
    "Python",
    "Google Sheet",
    "Portfolio",
  ],
  authors: [{ name: "Pushkar Singh Bisht" }],
  creator: "Pushkar Singh Bisht",
  publisher: "Pushkar Project Hub",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Pushkar Project Hub",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-background text-foreground">
        <div
          aria-hidden="true"
          className="bg-royal-backdrop pointer-events-none fixed inset-0 -z-10"
        />
        {children}
      </body>
    </html>
  );
}
