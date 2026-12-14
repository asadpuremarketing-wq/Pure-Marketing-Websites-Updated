import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Pure Marketing: Lead Generation, Social Media & AI Automation Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const RED = "#E62222";
const MARK_PATH = "M41 1Q52 25 81 35.5Q52 46 41 70Q30 46 1 35.5Q30 25 41 1Z";

export default async function Image() {
  const logo = await fetch(new URL("../public/brand/logo-horizontal-white.png", import.meta.url)).then((r) => r.arrayBuffer());
  const logoSrc = `data:image/png;base64,${Buffer.from(logo).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "#0b0b0b",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Brand diamond, cropped off the right edge */}
        <svg
          viewBox="0 0 82 71"
          width="620"
          height="536"
          style={{ position: "absolute", right: "-170px", top: "40px" }}
        >
          <path d={MARK_PATH} fill={RED} />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", padding: "64px 80px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={225} height={80} alt="" />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "56px",
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-1px",
              textTransform: "uppercase",
              color: "#ffffff",
            }}
          >
            <span>More leads.</span>
            <span>More customers.</span>
            <span style={{ color: RED }}>Zero missed calls.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            background: "#0b0b0b",
            padding: "26px 80px",
            fontSize: "24px",
            color: "#ffffff",
            gap: "48px",
          }}
        >
          {["Lead Generation", "Social Media", "AI Automation"].map((s, i) => (
            <span key={s} style={{ display: "flex", gap: "12px" }}>
              <span style={{ color: RED }}>0{i + 1}</span>
              {s}
            </span>
          ))}
          <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.5)" }}>puremarketing.ca</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
