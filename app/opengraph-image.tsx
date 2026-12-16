import { ImageResponse } from "next/og";

export const alt = "Pritesh Singh — Freelance Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0a0a", color: "#f4f4f0", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#c5ff41" }}>
          <div style={{ width: 16, height: 16, borderRadius: 16, background: "#c5ff41" }} /> Open for new projects
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 800, lineHeight: 0.95, letterSpacing: -4 }}>
          <span>WEB & MOBILE</span>
          <span style={{ color: "#ff4d00" }}>PRODUCTS</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, color: "#a0a09a" }}>
          <span>Pritesh Singh · Freelance Full-Stack Developer</span>
        </div>
      </div>
    ),
    size,
  );
}
