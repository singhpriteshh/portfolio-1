import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Matches the site wordmark: lowercase "p" with a blue dot on the near-black background.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#07080c", borderRadius: 16, position: "relative" }}>
        <div style={{ display: "flex", color: "#f4f4f2", fontSize: 50, fontWeight: 700, lineHeight: 1, marginTop: -4 }}>p</div>
        <div style={{ position: "absolute", right: 12, bottom: 15, width: 10, height: 10, borderRadius: 10, background: "#84afe5" }} />
      </div>
    ),
    size,
  );
}
