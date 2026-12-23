import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "SmartDoc VIP — Free PDF Tools Online";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #020617 0%, #172554 55%, #155e75 100%)",
          color: "white",
          fontFamily: "sans-serif",
          textAlign: "center",
          padding: "64px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 112,
            height: 112,
            borderRadius: 28,
            background: "linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)",
            fontSize: 48,
            fontWeight: 900,
            letterSpacing: "-2px",
            marginBottom: 36,
          }}
        >
          SD
        </div>
        <div
          style={{
            display: "flex",
            gap: 18,
            fontSize: 84,
            fontWeight: 900,
            letterSpacing: "-3px",
          }}
        >
          <span>SmartDoc</span>
          <span style={{ color: "#22d3ee" }}>VIP</span>
        </div>
        <div style={{ fontSize: 42, fontWeight: 700, marginTop: 18 }}>
          Free PDF Tools Online
        </div>
        <div style={{ fontSize: 28, color: "#bfdbfe", marginTop: 24 }}>
          Scan • Merge • OCR • Text to PDF
        </div>
      </div>
    ),
    { ...size }
  );
}
