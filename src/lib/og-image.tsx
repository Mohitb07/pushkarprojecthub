import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const OG_IMAGE_ALT =
  "Pushkar Project Hub — Pushkar Singh Bisht | Data Analyst Portfolio";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_CONTENT_TYPE = "image/png";

const CORE_TOOLS = [
  "Power BI",
  "SQL Server",
  "Advanced Excel",
  "VBA Macros",
  "Python",
  "MIS Reporting",
];

/**
 * Generates the branded 1200x630 Open Graph / Twitter share card in the royal-blue and orange theme.
 */
export function createOgImageResponse() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(145deg, #06184c 0%, #030d2c 58%, #02081c 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "6px",
                height: "28px",
                borderRadius: "4px",
                background: "#ff8c00",
              }}
            />
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "0.22em",
                color: "#e2e8f0",
              }}
            >
              {portfolioData.eyebrow}
            </span>
          </div>

          <span
            style={{
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#ff8c00",
            }}
          >
            {portfolioData.about.fullName}
          </span>
        </div>

        {/* Center Hero Title & Tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "18px",
              fontSize: "74px",
              fontWeight: 900,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: "#ffffff" }}>{portfolioData.brandPrimary}</span>
            <span style={{ color: "#ff8c00" }}>{portfolioData.brandAccent}</span>
          </div>

          <p
            style={{
              margin: 0,
              maxWidth: "960px",
              fontSize: "27px",
              lineHeight: 1.45,
              color: "#b6c8eb",
            }}
          >
            {portfolioData.tagline}
          </p>
        </div>

        {/* Bottom tools strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          {CORE_TOOLS.map((tool) => (
            <span
              key={tool}
              style={{
                padding: "10px 20px",
                borderRadius: "999px",
                border: "1px solid rgba(96, 165, 250, 0.45)",
                background: "rgba(7, 22, 63, 0.9)",
                fontSize: "19px",
                fontWeight: 600,
                color: "#ffffff",
              }}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    },
  );
}
