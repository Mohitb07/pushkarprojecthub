import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

/**
 * Generates the 180x180 Apple touch icon matching the PPH royal-blue and orange monogram.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "38px",
          background: "linear-gradient(135deg, #072266 0%, #030b24 100%)",
          border: "4px solid rgba(37, 99, 235, 0.7)",
          fontSize: "62px",
          fontWeight: 900,
          letterSpacing: "-0.03em",
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ color: "#ffffff" }}>P</span>
        <span style={{ color: "#ff8c00" }}>PH</span>
      </div>
    ),
    {
      ...size,
    },
  );
}
