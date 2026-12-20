import { ImageResponse } from "next/og";

export const alt = "Pritesh Singh — Full-stack Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#07080c", color: "#f4f4f2", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#9a9ca3", letterSpacing: 6 }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#84afe5" }} /> PRITESH SINGH
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 132, lineHeight: 1, letterSpacing: -4 }}>
          <span>Full-stack &</span>
          <span style={{ color: "#84afe5", fontStyle: "italic" }}>Software Engineer</span>
        </div>
        <div style={{ fontSize: 30, color: "#9a9ca3" }}>Selected work · Core projects · Skills · Journey</div>
      </div>
    ),
    size,
  );
}
